import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { AmbientBackground } from "@/components/AmbientBackground";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/quizzes")({
  head: () => ({
    meta: [
      { title: "Community check-ins — Aethera" },
      { name: "description", content: "Browse approved community-made wellbeing check-ins." },
    ],
  }),
  component: QuizzesPage,
});

type Row = {
  id: string;
  title: string;
  description: string;
  estimated_minutes: number;
  is_official: boolean;
  created_at: string;
};

function QuizzesPage() {
  const [rows, setRows] = useState<Row[] | null>(null);

  useEffect(() => {
    supabase
      .from("quizzes")
      .select("id,title,description,estimated_minutes,is_official,created_at")
      .eq("status", "approved")
      .order("created_at", { ascending: false })
      .then(({ data }) => setRows(data ?? []));
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <AmbientBackground />
      <SiteHeader />
      <main className="relative mx-auto max-w-5xl px-6 pb-24 pt-12 md:px-10">
        <div className="mb-12">
          <p className="text-xs uppercase tracking-[0.25em] text-accent">Community</p>
          <h1 className="mt-3 font-display text-4xl font-light text-foreground md:text-5xl">
            Check-ins crafted by people like you
          </h1>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Every quiz here was reviewed by a human moderator before it was shared. Not a medical
            diagnosis — a moment of reflection.
          </p>
        </div>

        <div className="mb-8 flex items-center justify-between">
          <div className="text-sm text-muted-foreground">
            {rows === null ? "Loading…" : `${rows.length} approved`}
          </div>
          <Link
            to="/create"
            className="rounded-full border border-border bg-surface/60 px-4 py-2 text-xs text-foreground transition hover:border-primary/40"
          >
            Submit your own →
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <Link
            to="/quiz"
            className="glass group relative overflow-hidden rounded-3xl p-7 transition hover:border-primary/30"
          >
            <div className="text-[10px] uppercase tracking-[0.25em] text-accent">Official</div>
            <h3 className="mt-3 font-display text-xl text-foreground">Inner Orbit</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              A gentle, ten-question check-in on how your mind has been moving.
            </p>
            <div className="mt-6 text-xs text-muted-foreground/80">~6 min · 10 questions</div>
          </Link>

          {(rows ?? []).map((r) => (
            <Link
              key={r.id}
              to="/quiz/$id"
              params={{ id: r.id }}
              className="glass group relative overflow-hidden rounded-3xl p-7 transition hover:border-primary/30"
            >
              {r.is_official && (
                <div className="text-[10px] uppercase tracking-[0.25em] text-accent">Official</div>
              )}
              <h3 className="mt-3 font-display text-xl text-foreground">{r.title}</h3>
              <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">{r.description}</p>
              <div className="mt-6 text-xs text-muted-foreground/80">
                ~{r.estimated_minutes} min
              </div>
            </Link>
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
