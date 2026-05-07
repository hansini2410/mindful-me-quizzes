import { createFileRoute, Link } from "@tanstack/react-router";
import { AmbientBackground } from "@/components/AmbientBackground";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <AmbientBackground />
      <SiteHeader />

      {/* Hero */}
      <main className="relative">
        <section className="mx-auto max-w-6xl px-6 pb-32 pt-20 md:px-10 md:pt-28">
          <div className="mx-auto max-w-3xl text-center animate-fade-in">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-primary">
              <span className="h-1.5 w-1.5 animate-pulse-glow rounded-full bg-accent" />
              Inner Orbit Assessment
            </div>

            <h1 className="mt-8 font-display text-5xl font-light leading-[1.05] tracking-tight text-balance text-foreground md:text-7xl">
              Find your quiet in the{" "}
              <span className="text-gradient-aurora italic">cosmic hum.</span>
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
              A private, unhurried space to map how your mind has been moving —
              and to share check-ins of your own design with a thoughtful
              community.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                to="/quiz"
                className="group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-gradient-aurora px-8 py-3.5 text-sm font-medium tracking-wide text-primary-foreground glow-nebula transition hover:scale-[1.02]"
              >
                <span className="relative z-10">Begin the check-in</span>
              </Link>
              <Link
                to="/quizzes"
                className="inline-flex items-center gap-2 px-4 py-3 text-sm text-muted-foreground transition hover:text-foreground"
              >
                <span>Browse community quizzes</span>
                <span aria-hidden>→</span>
              </Link>
            </div>

            <p className="mt-8 text-xs italic text-muted-foreground/70">
              Approx. 6 minutes · Anonymous · Not a medical diagnosis
            </p>
          </div>

          {/* Floating preview card */}
          <div className="relative mx-auto mt-24 max-w-3xl">
            <div
              className="absolute -inset-6 rounded-[2.5rem] bg-gradient-aurora opacity-20 blur-3xl"
              aria-hidden
            />
            <div className="glass relative rounded-3xl p-1 shadow-elevated">
              <div className="rounded-[calc(1.5rem-4px)] bg-surface/80 p-8 md:p-12">
                <div className="mb-8 flex items-center justify-between text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  <span>Session preview</span>
                  <span className="text-accent tabular-nums">01 / 10</span>
                </div>
                <div className="mb-8 h-[2px] w-full overflow-hidden rounded-full bg-border">
                  <div className="h-full w-[10%] rounded-full bg-gradient-aurora" />
                </div>
                <h2 className="font-display text-2xl font-light leading-snug text-foreground md:text-3xl">
                  When you wake up, what is the first thing you usually notice?
                </h2>
                <div className="mt-8 grid gap-3 md:grid-cols-2">
                  {[
                    "A quiet readiness",
                    "A faint hum of tasks",
                    "A weight in my chest",
                    "A scattered pull",
                  ].map((opt) => (
                    <div
                      key={opt}
                      className="rounded-2xl border border-border bg-background/40 p-5 text-sm text-muted-foreground transition hover:border-primary/40 hover:bg-surface-elevated hover:text-foreground"
                    >
                      {opt}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pillars */}
        <section
          id="ethics"
          className="relative mx-auto max-w-6xl px-6 py-24 md:px-10"
        >
          <div className="mb-16 max-w-2xl">
            <p className="text-xs uppercase tracking-[0.25em] text-accent">
              Built with care
            </p>
            <h2 className="mt-4 font-display text-4xl font-light leading-tight text-foreground md:text-5xl">
              A different kind of wellbeing tool.
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                title: "Private by design",
                body: "Your responses belong to you. No tracking pixels, no behavioural ads, no selling your reflections.",
              },
              {
                title: "No dark patterns",
                body: "No countdowns, no fear-based copy, no nudges to upgrade. Just an honest space to listen.",
              },
              {
                title: "Community-shaped",
                body: "Anyone can craft a check-in. Every quiz is reviewed by a human moderator before it's shared.",
              },
            ].map((p) => (
              <div
                key={p.title}
                className="glass group relative overflow-hidden rounded-3xl p-8 transition hover:border-primary/30"
              >
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-aurora opacity-0 blur-3xl transition group-hover:opacity-30" />
                <div className="relative">
                  <div className="mb-6 inline-flex h-10 w-10 items-center justify-center rounded-full border border-primary/30 bg-primary/10">
                    <span className="h-2 w-2 rounded-full bg-gradient-aurora" />
                  </div>
                  <h3 className="font-display text-xl font-medium text-foreground">
                    {p.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {p.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="relative mx-auto max-w-4xl px-6 pb-32 md:px-10">
          <div className="glass relative overflow-hidden rounded-[2rem] px-8 py-16 text-center md:py-20">
            <div
              className="absolute inset-0 opacity-50"
              style={{
                background:
                  "radial-gradient(ellipse at center, oklch(0.7 0.18 280 / 0.25), transparent 60%)",
              }}
              aria-hidden
            />
            <div className="relative">
              <h2 className="mx-auto max-w-2xl font-display text-3xl font-light leading-tight text-foreground md:text-5xl">
                Six minutes with yourself.
              </h2>
              <p className="mx-auto mt-4 max-w-lg text-muted-foreground">
                That's all the Inner Orbit asks. No account required to begin.
              </p>
              <Link
                to="/quiz"
                className="mt-10 inline-flex items-center justify-center rounded-full bg-gradient-aurora px-8 py-3.5 text-sm font-medium text-primary-foreground glow-nebula transition hover:scale-[1.02]"
              >
                Take the check-in
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
