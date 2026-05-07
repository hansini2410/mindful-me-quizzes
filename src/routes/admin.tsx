import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";
import { AmbientBackground } from "@/components/AmbientBackground";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Moderation — Aethera" }] }),
  component: AdminPage,
});

type Row = {
  id: string;
  title: string;
  description: string;
  status: string;
  feedback: string | null;
  created_at: string;
  questions: unknown;
  bands: unknown;
};

function AdminPage() {
  const { user, isAdmin, loading } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState<"pending" | "approved" | "rejected">("pending");
  const [rows, setRows] = useState<Row[]>([]);
  const [feedback, setFeedback] = useState<Record<string, string>>({});

  const load = useCallback(async () => {
    const { data } = await supabase
      .from("quizzes")
      .select("id,title,description,status,feedback,created_at,questions,bands")
      .eq("status", tab)
      .order("created_at", { ascending: false });
    setRows((data as Row[]) ?? []);
  }, [tab]);

  useEffect(() => {
    if (!loading && (!user || !isAdmin)) navigate({ to: "/" });
  }, [user, isAdmin, loading, navigate]);

  useEffect(() => {
    if (isAdmin) load();
  }, [isAdmin, load]);

  const approve = async (id: string) => {
    const { error } = await supabase.from("quizzes").update({ status: "approved", feedback: null }).eq("id", id);
    if (error) toast.error(error.message);
    else { toast.success("Approved"); load(); }
  };
  const reject = async (id: string) => {
    const { error } = await supabase.from("quizzes").update({ status: "rejected", feedback: feedback[id] || null }).eq("id", id);
    if (error) toast.error(error.message);
    else { toast.success("Rejected"); load(); }
  };

  if (!isAdmin) return null;

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <AmbientBackground />
      <SiteHeader />
      <main className="relative mx-auto max-w-5xl px-6 pb-24 pt-12 md:px-10">
        <p className="text-xs uppercase tracking-[0.25em] text-accent">Moderation</p>
        <h1 className="mt-3 font-display text-4xl font-light text-foreground">Review queue</h1>

        <div className="mt-8 inline-flex rounded-full border border-border bg-surface/60 p-1">
          {(["pending", "approved", "rejected"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`rounded-full px-4 py-1.5 text-xs capitalize transition ${
                tab === t ? "bg-gradient-aurora text-primary-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="mt-8 space-y-5">
          {rows.length === 0 && (
            <div className="glass rounded-3xl p-6 text-sm text-muted-foreground">Nothing here.</div>
          )}
          {rows.map((q) => {
            const qs = (q.questions as { prompt: string; options: { label: string; score: number }[] }[]) ?? [];
            const bs = (q.bands as { label: string; min: number; max: number }[]) ?? [];
            return (
              <div key={q.id} className="glass rounded-3xl p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-xl text-foreground">{q.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{q.description}</p>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {new Date(q.created_at).toLocaleString()}
                  </div>
                </div>

                <details className="mt-4">
                  <summary className="cursor-pointer text-xs uppercase tracking-[0.2em] text-accent">
                    Preview {qs.length} questions · {bs.length} bands
                  </summary>
                  <div className="mt-4 space-y-3 text-sm">
                    {qs.map((qq, i) => (
                      <div key={i} className="rounded-2xl border border-border bg-background/40 p-3">
                        <div className="font-medium text-foreground">{i + 1}. {qq.prompt}</div>
                        <ul className="mt-2 space-y-1 text-muted-foreground">
                          {qq.options.map((o, j) => (
                            <li key={j}>• {o.label} <span className="text-xs text-accent">({o.score})</span></li>
                          ))}
                        </ul>
                      </div>
                    ))}
                    <div className="rounded-2xl border border-border bg-background/40 p-3 text-muted-foreground">
                      Bands: {bs.map((b) => `${b.label} ${b.min}–${b.max}`).join(" · ")}
                    </div>
                  </div>
                </details>

                {tab === "pending" && (
                  <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                    <input
                      placeholder="Optional rejection feedback"
                      value={feedback[q.id] ?? ""}
                      onChange={(e) => setFeedback({ ...feedback, [q.id]: e.target.value })}
                      className="flex-1 rounded-full border border-border bg-background/40 px-4 py-2 text-sm outline-none focus:border-primary/50"
                    />
                    <button
                      onClick={() => reject(q.id)}
                      className="rounded-full border border-destructive/30 bg-destructive/10 px-5 py-2 text-sm text-destructive hover:bg-destructive/20"
                    >
                      Reject
                    </button>
                    <button
                      onClick={() => approve(q.id)}
                      className="rounded-full bg-gradient-aurora px-5 py-2 text-sm font-medium text-primary-foreground"
                    >
                      Approve
                    </button>
                  </div>
                )}
                {tab !== "pending" && q.feedback && (
                  <div className="mt-3 text-xs italic text-muted-foreground">
                    Feedback: {q.feedback}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
