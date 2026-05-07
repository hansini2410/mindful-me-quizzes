import { Link, useNavigate } from "@tanstack/react-router";
import { useAuth } from "@/hooks/useAuth";

export function SiteHeader() {
  const { user, isAdmin, signOut } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="relative z-20">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-6 md:px-10">
        <Link to="/" className="group flex items-center gap-2.5">
          <span className="relative flex h-8 w-8 items-center justify-center">
            <span className="absolute inset-0 rounded-full bg-gradient-aurora opacity-80 blur-md transition group-hover:opacity-100" />
            <span className="relative h-3 w-3 rounded-full bg-gradient-aurora" />
          </span>
          <span className="font-display text-xl font-medium tracking-tight text-foreground">
            Aethera
          </span>
        </Link>

        <div className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
          <Link to="/quiz" className="transition-colors hover:text-foreground">
            Inner Orbit
          </Link>
          <Link to="/quizzes" className="transition-colors hover:text-foreground">
            Community
          </Link>
          {user && (
            <>
              <Link to="/create" className="transition-colors hover:text-foreground">
                Create
              </Link>
              <Link to="/dashboard" className="transition-colors hover:text-foreground">
                Dashboard
              </Link>
            </>
          )}
          {isAdmin && (
            <Link to="/admin" className="text-accent transition-colors hover:text-foreground">
              Admin
            </Link>
          )}
        </div>

        <div className="flex items-center gap-3">
          {user ? (
            <button
              onClick={async () => {
                await signOut();
                navigate({ to: "/" });
              }}
              className="rounded-full border border-border bg-surface/60 px-4 py-2 text-xs text-foreground backdrop-blur transition hover:border-primary/40"
            >
              Sign out
            </button>
          ) : (
            <Link
              to="/auth"
              className="rounded-full border border-border bg-surface/60 px-5 py-2 text-sm text-foreground backdrop-blur transition hover:border-primary/40 hover:bg-surface"
            >
              Sign in
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
}
