import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { AmbientBackground } from "@/components/AmbientBackground";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { z } from "zod";

export const Route = createFileRoute("/create")({
  head: () => ({ meta: [{ title: "Create a check-in — Aethera" }] }),
  component: CreatePage,
});

type Opt = { label: string; description?: string; score: number };
type Q = { id: string; prompt: string; options: Opt[] };
type Band = { min: number; max: number; label: string; headline: string; body: string; suggestions: string[] };

const newOption = (score = 0): Opt => ({ label: "", score });
const newQuestion = (): Q => ({
  id: crypto.randomUUID(),
  prompt: "",
  options: [newOption(0), newOption(1), newOption(2), newOption(3)],
});
const newBand = (): Band => ({ min: 0, max: 0, label: "", headline: "", body: "", suggestions: [] });

const schema = z.object({
  title: z.string().trim().min(3).max(120),
  description: z.string().trim().max(600),
  estimated_minutes: z.number().int().min(1).max(60),
  questions: z.array(z.object({
    prompt: z.string().trim().min(3).max(300),
    options: z.array(z.object({
      label: z.string().trim().min(1).max(140),
      description: z.string().trim().max(280).optional(),
      score: z.number().int().min(0).max(10),
    })).min(2).max(8),
  })).min(1).max(30),
  bands: z.array(z.object({
    min: z.number().int().min(0),
    max: z.number().int().min(0),
    label: z.string().trim().min(1).max(60),
    headline: z.string().trim().min(1).max(200),
    body: z.string().trim().min(1).max(800),
    suggestions: z.array(z.string().trim().min(1).max(280)).max(10),
  })).min(1).max(10),
});

function CreatePage() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [minutes, setMinutes] = useState(5);
  const [questions, setQuestions] = useState<Q[]>([newQuestion()]);
  const [bands, setBands] = useState<Band[]>([newBand()]);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!loading && !user) navigate({ to: "/auth" });
  }, [user, loading, navigate]);

  const updateQ = (i: number, patch: Partial<Q>) =>
    setQuestions((qs) => qs.map((q, idx) => (idx === i ? { ...q, ...patch } : q)));
  const updateOpt = (qi: number, oi: number, patch: Partial<Opt>) =>
    setQuestions((qs) =>
      qs.map((q, idx) =>
        idx === qi ? { ...q, options: q.options.map((o, j) => (j === oi ? { ...o, ...patch } : o)) } : q,
      ),
    );

  const submit = async () => {
    const parsed = schema.safeParse({
      title, description, estimated_minutes: minutes, questions, bands,
    });
    if (!parsed.success) {
      toast.error(parsed.error.issues[0].message);
      return;
    }
    setBusy(true);
    const { error } = await supabase.from("quizzes").insert({
      title: parsed.data.title,
      description: parsed.data.description,
      estimated_minutes: parsed.data.estimated_minutes,
      questions: parsed.data.questions as never,
      bands: parsed.data.bands as never,
      status: "pending",
      is_official: false,
      created_by: user!.id,
    });
    setBusy(false);
    if (error) {
      toast.error(error.message);
    } else {
      toast.success("Submitted for review. Thank you for contributing.");
      navigate({ to: "/dashboard" });
    }
  };

  const inputCls =
    "w-full rounded-2xl border border-border bg-background/40 px-4 py-3 text-sm text-foreground outline-none transition focus:border-primary/50";

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <AmbientBackground />
      <SiteHeader />
      <main className="relative mx-auto max-w-3xl px-6 pb-24 pt-12 md:px-10">
        <p className="text-xs uppercase tracking-[0.25em] text-accent">Create</p>
        <h1 className="mt-3 font-display text-4xl font-light text-foreground">Craft a check-in</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Your quiz will be reviewed by a moderator before becoming public. Please write with care
          — these reflections may reach someone in a tender moment.
        </p>

        <section className="mt-10 space-y-4">
          <input className={inputCls} placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
          <textarea
            className={inputCls + " min-h-[100px] resize-y"}
            placeholder="Short description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <label className="flex items-center gap-3 text-sm text-muted-foreground">
            Estimated minutes:
            <input
              type="number"
              min={1}
              max={60}
              className={inputCls + " w-24"}
              value={minutes}
              onChange={(e) => setMinutes(Number(e.target.value) || 1)}
            />
          </label>
        </section>

        <section className="mt-12">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-xl text-foreground">Questions</h2>
            <button
              onClick={() => setQuestions((qs) => [...qs, newQuestion()])}
              className="rounded-full border border-border px-3 py-1.5 text-xs text-foreground hover:border-primary/40"
            >
              + Add question
            </button>
          </div>
          <div className="space-y-6">
            {questions.map((q, qi) => (
              <div key={q.id} className="glass rounded-3xl p-6">
                <div className="mb-3 flex items-center justify-between text-xs text-muted-foreground">
                  <span>Question {qi + 1}</span>
                  {questions.length > 1 && (
                    <button
                      onClick={() => setQuestions((qs) => qs.filter((_, i) => i !== qi))}
                      className="text-destructive hover:opacity-80"
                    >
                      Remove
                    </button>
                  )}
                </div>
                <textarea
                  className={inputCls + " min-h-[70px]"}
                  placeholder="Prompt"
                  value={q.prompt}
                  onChange={(e) => updateQ(qi, { prompt: e.target.value })}
                />
                <div className="mt-4 space-y-3">
                  {q.options.map((o, oi) => (
                    <div key={oi} className="grid gap-2 md:grid-cols-[1fr_120px_60px]">
                      <input
                        className={inputCls}
                        placeholder={`Option ${oi + 1}`}
                        value={o.label}
                        onChange={(e) => updateOpt(qi, oi, { label: e.target.value })}
                      />
                      <input
                        className={inputCls}
                        placeholder="Optional hint"
                        value={o.description ?? ""}
                        onChange={(e) => updateOpt(qi, oi, { description: e.target.value })}
                      />
                      <input
                        type="number"
                        className={inputCls}
                        min={0}
                        max={10}
                        value={o.score}
                        onChange={(e) => updateOpt(qi, oi, { score: Number(e.target.value) || 0 })}
                      />
                    </div>
                  ))}
                  <div className="flex justify-end gap-3 text-xs">
                    <button
                      onClick={() =>
                        updateQ(qi, { options: [...q.options, newOption(q.options.length)] })
                      }
                      className="text-muted-foreground hover:text-foreground"
                    >
                      + option
                    </button>
                    {q.options.length > 2 && (
                      <button
                        onClick={() => updateQ(qi, { options: q.options.slice(0, -1) })}
                        className="text-muted-foreground hover:text-foreground"
                      >
                        − option
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-12">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-xl text-foreground">Result bands</h2>
            <button
              onClick={() => setBands((bs) => [...bs, newBand()])}
              className="rounded-full border border-border px-3 py-1.5 text-xs text-foreground hover:border-primary/40"
            >
              + Add band
            </button>
          </div>
          <p className="mb-4 text-xs text-muted-foreground">
            Map a score range to a label and reflection. The total score is the sum of chosen
            option scores.
          </p>
          <div className="space-y-4">
            {bands.map((b, bi) => (
              <div key={bi} className="glass rounded-3xl p-6">
                <div className="grid gap-3 md:grid-cols-4">
                  <input type="number" className={inputCls} placeholder="Min score" value={b.min}
                    onChange={(e) => setBands((bs) => bs.map((x, i) => i === bi ? { ...x, min: Number(e.target.value) || 0 } : x))} />
                  <input type="number" className={inputCls} placeholder="Max score" value={b.max}
                    onChange={(e) => setBands((bs) => bs.map((x, i) => i === bi ? { ...x, max: Number(e.target.value) || 0 } : x))} />
                  <input className={inputCls + " md:col-span-2"} placeholder="Label (e.g. Settled)" value={b.label}
                    onChange={(e) => setBands((bs) => bs.map((x, i) => i === bi ? { ...x, label: e.target.value } : x))} />
                </div>
                <input className={inputCls + " mt-3"} placeholder="Headline" value={b.headline}
                  onChange={(e) => setBands((bs) => bs.map((x, i) => i === bi ? { ...x, headline: e.target.value } : x))} />
                <textarea className={inputCls + " mt-3 min-h-[80px]"} placeholder="Reflection body" value={b.body}
                  onChange={(e) => setBands((bs) => bs.map((x, i) => i === bi ? { ...x, body: e.target.value } : x))} />
                <textarea className={inputCls + " mt-3 min-h-[60px]"} placeholder="Suggestions (one per line)"
                  value={b.suggestions.join("\n")}
                  onChange={(e) => setBands((bs) => bs.map((x, i) => i === bi ? { ...x, suggestions: e.target.value.split("\n").map(s => s.trim()).filter(Boolean) } : x))} />
                {bands.length > 1 && (
                  <button
                    onClick={() => setBands((bs) => bs.filter((_, i) => i !== bi))}
                    className="mt-3 text-xs text-destructive hover:opacity-80"
                  >
                    Remove band
                  </button>
                )}
              </div>
            ))}
          </div>
        </section>

        <div className="mt-10 rounded-2xl border border-border bg-background/30 p-4 text-xs italic text-muted-foreground">
          Reminder: this platform is not a medical diagnosis. Please write content that is
          ethical, kind, and free of manipulation or fear-based pressure.
        </div>

        <button
          onClick={submit}
          disabled={busy}
          className="mt-6 w-full rounded-full bg-gradient-aurora py-3.5 text-sm font-medium text-primary-foreground glow-nebula transition hover:scale-[1.01] disabled:opacity-60"
        >
          {busy ? "Submitting…" : "Submit for review"}
        </button>
      </main>
      <SiteFooter />
    </div>
  );
}
