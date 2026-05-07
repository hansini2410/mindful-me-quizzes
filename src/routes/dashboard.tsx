import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { AmbientBackground } from "@/components/AmbientBackground";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/dashboard")({
  head: () => ({ meta: [{ title: "Your dashboard — Aethera" }] }),
  component: DashboardPage,
});

type QuizRow = { id: string; title: string; status: string; feedback: string | null; created_at: string };
type SubRow = { id: string; quiz_id: string; score: number; band_label: string | null; created_at: string; quizzes: { title: string } | null };

function statusColor(s: string) {
  if (s === "approved") return "text-accent border-accent/30 bg-accent/10";
  if (s === "rejected") return "text-destructive border-destructive/30 bg-destructive/10";
  return "text-muted-foreground border-border bg-surface";
}

function DashboardPage() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const [quizzes, setQuizzes] = useState<QuizRow[]>([]);
  const [subs, setSubs] = useState<SubRow[]>([]);

  useEffect(() => {
    if (!loading && !user) navigate({ to: "/auth" });
  }, [user, loading, navigate]);

  useEffect(() => {
    if (!user) return;
    supabase
      .from("quizzes")
      .select("id,title,status,feedback,created_at")
      .eq("created_by", user.id)
      .order("created_at", { ascending: false })
      .then(({ data }) => setQuizzes(data ?? []));
    supabase
      .from("quiz_submissions")
      .select("id,quiz_id,score,band_label,created_at,quizzes(title)")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .then(({ data }) => setSubs((data as SubRow[]) ?? []));
  }, [user]);

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <AmbientBackground />
      <SiteHeader />
      <main className="relative mx-auto max-w-5xl px-6 pb-24 pt-12 md:px-10">
        <p className="text-xs uppercase tracking-[0.25em] text-accent">Your space</p>
        <h1 className="mt-3 font-display text-4xl font-light text-foreground">Dashboard</h1>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          <div className="glass rounded-3xl p-6">
            <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Submitted</div>
            <div className="mt-2 font-display text-4xl text-gradient-aurora">{quizzes.length}</div>
          </div>
          <div className="glass rounded-3xl p-6">
            <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Approved</div>
            <div className="mt-2 font-display text-4xl text-gradient-aurora">
              {quizzes.filter((q) => q.status === "approved").length}
            </div>
          </div>
          <div className="glass rounded-3xl p-6">
            <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Check-ins taken</div>
            <div className="mt-2 font-display text-4xl text-gradient-aurora">{subs.length}</div>
          </div>
        </div>

        <section className="mt-12">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-2xl text-foreground">Your quizzes</h2>
            <Link
              to="/create"
              className="rounded-full border border-border bg-surface/60 px-4 py-2 text-xs text-foreground hover:border-primary/40"
            >
              + New
            </Link>
          </div>
          {quizzes.length === 0 ? (
            <div className="glass rounded-3xl p-6 text-sm text-muted-foreground">
              You haven't submitted any check-ins yet.
            </div>
          ) : (
            <ul className="space-y-3">
              {quizzes.map((q) => (
                <li key={q.id} className="glass flex items-center justify-between gap-4 rounded-2xl p-5">
                  <div>
                    <div className="font-medium text-foreground">{q.title}</div>
                    {q.feedback && (
                      <div className="mt-1 text-xs italic text-muted-foreground">
                        Feedback: {q.feedback}
                      </div>
                    )}
                  </div>
                  <span className={`rounded-full border px-3 py-1 text-xs ${statusColor(q.status)}`}>
                    {q.status}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="mt-12">
          <h2 className="mb-4 font-display text-2xl text-foreground">Recent reflections</h2>
          {subs.length === 0 ? (
            <div className="glass rounded-3xl p-6 text-sm text-muted-foreground">
              No check-ins taken yet.
            </div>
          ) : (
            <ul className="space-y-3">
              {subs.map((s) => (
                <li key={s.id} className="glass flex items-center justify-between gap-4 rounded-2xl p-5">
                  <div>
                    <div className="font-medium text-foreground">{s.quizzes?.title ?? "Quiz"}</div>
                    <div className="mt-1 text-xs text-muted-foreground">
                      {new Date(s.created_at).toLocaleString()}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-display text-2xl text-gradient-aurora">{s.score}</div>
                    {s.band_label && (
                      <div className="text-xs text-muted-foreground">{s.band_label}</div>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
