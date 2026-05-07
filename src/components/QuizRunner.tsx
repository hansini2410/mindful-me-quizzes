import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import type { Quiz, ResultBand } from "@/data/sampleQuiz";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";

type Props = {
  quiz: Quiz;
  quizId?: string; // db id, if persisted — enables saving submissions
};

export function QuizRunner({ quiz, quizId }: Props) {
  const total = quiz.questions.length;
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [done, setDone] = useState(false);
  const { user } = useAuth();

  const progress = done ? 100 : Math.round((index / total) * 100);
  const score = useMemo(() => answers.reduce((s, v) => s + v, 0), [answers]);
  const band: ResultBand | undefined = useMemo(() => {
    if (!done) return undefined;
    return quiz.bands.find((b) => score >= b.min && score <= b.max);
  }, [done, score, quiz.bands]);

  const handleAnswer = async (optionScore: number) => {
    const next = [...answers, optionScore];
    setAnswers(next);
    if (index + 1 >= total) {
      setDone(true);
      // persist submission if signed in and quiz is real
      if (user && quizId) {
        const finalScore = next.reduce((s, v) => s + v, 0);
        const matched = quiz.bands.find((b) => finalScore >= b.min && finalScore <= b.max);
        await supabase.from("quiz_submissions").insert({
          quiz_id: quizId,
          user_id: user.id,
          score: finalScore,
          band_label: matched?.label ?? null,
          answers: next,
        });
      }
    } else {
      setIndex(index + 1);
    }
  };

  const handleRestart = () => {
    setAnswers([]);
    setIndex(0);
    setDone(false);
  };

  const current = quiz.questions[index];
  const maxScore = quiz.questions.reduce(
    (s, q) => s + Math.max(...q.options.map((o) => o.score)),
    0,
  );

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-10">
        <div className="mb-3 flex items-center justify-between text-xs uppercase tracking-[0.2em] text-muted-foreground">
          <span>{done ? "Reflection" : `Question ${index + 1} of ${total}`}</span>
          <span className="text-accent tabular-nums">{progress}%</span>
        </div>
        <div className="h-[2px] w-full overflow-hidden rounded-full bg-border">
          <div
            className="h-full rounded-full bg-gradient-aurora transition-all duration-700 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {!done && current && (
        <div key={current.id} className="animate-fade-in">
          <div className="glass relative overflow-hidden rounded-3xl p-8 shadow-elevated md:p-12">
            <div
              className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-gradient-aurora opacity-20 blur-3xl"
              aria-hidden
            />
            <h1 className="relative font-display text-2xl font-light leading-snug text-foreground md:text-4xl">
              {current.prompt}
            </h1>

            <div className="relative mt-10 grid gap-3 md:grid-cols-2">
              {current.options.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => handleAnswer(opt.score)}
                  className="group relative overflow-hidden rounded-2xl border border-border bg-background/40 p-5 text-left transition hover:-translate-y-0.5 hover:border-primary/40 hover:bg-surface-elevated"
                >
                  <div className="absolute inset-0 bg-gradient-aurora opacity-0 transition group-hover:opacity-[0.06]" />
                  <div className="relative">
                    <div className="text-base font-medium text-foreground">{opt.label}</div>
                    {opt.description && (
                      <div className="mt-1 text-sm text-muted-foreground">{opt.description}</div>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between text-xs text-muted-foreground/70">
            <button
              onClick={() => {
                if (index > 0) {
                  setIndex(index - 1);
                  setAnswers(answers.slice(0, -1));
                }
              }}
              disabled={index === 0}
              className="uppercase tracking-[0.2em] transition hover:text-foreground disabled:cursor-not-allowed disabled:opacity-30"
            >
              ← Previous
            </button>
            <span className="italic">There are no right answers here.</span>
          </div>
        </div>
      )}

      {done && band && (
        <div className="animate-fade-in">
          <div className="glass relative overflow-hidden rounded-3xl p-8 shadow-elevated md:p-12">
            <div
              className="absolute inset-0 opacity-40"
              style={{
                background:
                  "radial-gradient(ellipse at top, oklch(0.7 0.18 280 / 0.3), transparent 60%)",
              }}
              aria-hidden
            />
            <div className="relative">
              <div className="text-xs uppercase tracking-[0.25em] text-accent">Your reflection</div>
              <h1 className="mt-4 font-display text-4xl font-light leading-tight text-foreground md:text-5xl">
                {band.headline}
              </h1>

              <div className="mt-8 flex items-end gap-6">
                <div>
                  <div className="font-display text-6xl font-light text-gradient-aurora">{score}</div>
                  <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                    out of {maxScore}
                  </div>
                </div>
                <div className="mb-1 inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm text-foreground">
                  {band.label}
                </div>
              </div>

              <p className="mt-8 text-lg leading-relaxed text-muted-foreground">{band.body}</p>

              {band.suggestions.length > 0 && (
                <div className="mt-10">
                  <div className="mb-4 text-xs uppercase tracking-[0.2em] text-accent">
                    Gentle next steps
                  </div>
                  <ul className="space-y-3">
                    {band.suggestions.map((s, i) => (
                      <li
                        key={i}
                        className="flex gap-3 rounded-2xl border border-border bg-background/40 p-4 text-sm text-foreground"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-aurora" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-8 rounded-2xl border border-border bg-background/30 p-5 text-xs italic leading-relaxed text-muted-foreground">
                This is not a medical diagnosis. It's a self-reflection tool — if anything here
                feels heavy, please consider talking with a qualified mental health professional.
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <button
                  onClick={handleRestart}
                  className="inline-flex items-center justify-center rounded-full border border-border bg-surface px-6 py-3 text-sm text-foreground transition hover:border-primary/40"
                >
                  Take it again
                </button>
                <Link
                  to="/quizzes"
                  className="inline-flex items-center justify-center rounded-full bg-gradient-aurora px-6 py-3 text-sm font-medium text-primary-foreground glow-nebula transition hover:scale-[1.02]"
                >
                  Browse more check-ins
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
