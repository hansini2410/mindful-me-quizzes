
-- Enums
create type public.app_role as enum ('admin', 'user');
create type public.quiz_status as enum ('pending', 'approved', 'rejected');

-- Profiles
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  created_at timestamptz not null default now()
);
alter table public.profiles enable row level security;

create policy "profiles_select_own" on public.profiles for select to authenticated using (auth.uid() = id);
create policy "profiles_update_own" on public.profiles for update to authenticated using (auth.uid() = id);
create policy "profiles_insert_own" on public.profiles for insert to authenticated with check (auth.uid() = id);

-- User roles (separate table to prevent privilege escalation)
create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  role public.app_role not null,
  created_at timestamptz not null default now(),
  unique (user_id, role)
);
alter table public.user_roles enable row level security;

create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.user_roles where user_id = _user_id and role = _role)
$$;

create policy "user_roles_select_own" on public.user_roles for select to authenticated
  using (auth.uid() = user_id or public.has_role(auth.uid(), 'admin'));
create policy "user_roles_admin_all" on public.user_roles for all to authenticated
  using (public.has_role(auth.uid(), 'admin')) with check (public.has_role(auth.uid(), 'admin'));

-- Quizzes
create table public.quizzes (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  estimated_minutes int not null default 5,
  questions jsonb not null default '[]'::jsonb,
  bands jsonb not null default '[]'::jsonb,
  status public.quiz_status not null default 'pending',
  feedback text,
  created_by uuid references auth.users(id) on delete set null,
  is_official boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.quizzes enable row level security;

create policy "quizzes_select_approved_public" on public.quizzes for select to anon, authenticated
  using (status = 'approved');
create policy "quizzes_select_own" on public.quizzes for select to authenticated
  using (created_by = auth.uid());
create policy "quizzes_select_admin" on public.quizzes for select to authenticated
  using (public.has_role(auth.uid(), 'admin'));
create policy "quizzes_insert_auth" on public.quizzes for insert to authenticated
  with check (created_by = auth.uid() and status = 'pending' and is_official = false);
create policy "quizzes_update_own_pending" on public.quizzes for update to authenticated
  using (created_by = auth.uid() and status = 'pending')
  with check (created_by = auth.uid() and status = 'pending');
create policy "quizzes_update_admin" on public.quizzes for update to authenticated
  using (public.has_role(auth.uid(), 'admin'));
create policy "quizzes_delete_admin" on public.quizzes for delete to authenticated
  using (public.has_role(auth.uid(), 'admin'));

create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end; $$;
create trigger trg_quizzes_updated before update on public.quizzes
  for each row execute function public.touch_updated_at();

-- Submissions
create table public.quiz_submissions (
  id uuid primary key default gen_random_uuid(),
  quiz_id uuid not null references public.quizzes(id) on delete cascade,
  user_id uuid references auth.users(id) on delete set null,
  score int not null,
  band_label text,
  answers jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);
alter table public.quiz_submissions enable row level security;

create policy "submissions_insert_own" on public.quiz_submissions for insert to authenticated
  with check (user_id = auth.uid());
create policy "submissions_select_own" on public.quiz_submissions for select to authenticated
  using (user_id = auth.uid());
create policy "submissions_select_admin" on public.quiz_submissions for select to authenticated
  using (public.has_role(auth.uid(), 'admin'));

-- Trigger: on signup -> create profile + assign 'user' role
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, coalesce(new.raw_user_meta_data->>'display_name', split_part(new.email, '@', 1)))
  on conflict (id) do nothing;
  insert into public.user_roles (user_id, role) values (new.id, 'user')
  on conflict do nothing;
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
