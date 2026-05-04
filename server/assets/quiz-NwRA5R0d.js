import { r as reactExports, T as jsxRuntimeExports } from "./worker-entry-DNXIGip7.js";
import { L as Link } from "./router-CB5_6C5i.js";
import { A as AmbientBackground, S as SiteHeader, a as SiteFooter } from "./SiteFooter-DIraWaWK.js";
import "node:events";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
const sampleQuiz = {
  questions: [
    {
      id: "q1",
      prompt: "When you wake up, what is the first thing you usually notice?",
      options: [
        { label: "A quiet readiness", description: "I feel reasonably grounded.", score: 0 },
        { label: "A faint hum of tasks", description: "My mind starts listing things.", score: 1 },
        { label: "A weight in my chest", description: "It takes effort to begin.", score: 2 },
        { label: "A scattered pull", description: "I'm pulled in several directions at once.", score: 3 }
      ]
    },
    {
      id: "q2",
      prompt: "How easily can you focus on something for fifteen minutes?",
      options: [
        { label: "Easily", score: 0 },
        { label: "With small effort", score: 1 },
        { label: "Only sometimes", score: 2 },
        { label: "Rarely right now", score: 3 }
      ]
    },
    {
      id: "q3",
      prompt: "How often have small moments brought you genuine pleasure recently?",
      options: [
        { label: "Most days", score: 0 },
        { label: "A few times a week", score: 1 },
        { label: "Once or twice", score: 2 },
        { label: "Almost never", score: 3 }
      ]
    },
    {
      id: "q4",
      prompt: "What does your sleep feel like lately?",
      options: [
        { label: "Restful", score: 0 },
        { label: "A little uneven", score: 1 },
        { label: "Often interrupted", score: 2 },
        { label: "Difficult to come by", score: 3 }
      ]
    },
    {
      id: "q5",
      prompt: "When a worry arrives, how does it usually move?",
      options: [
        { label: "It passes through", score: 0 },
        { label: "It lingers a while", score: 1 },
        { label: "It loops for hours", score: 2 },
        { label: "It stays for days", score: 3 }
      ]
    },
    {
      id: "q6",
      prompt: "How connected do you feel to the people around you?",
      options: [
        { label: "Warmly connected", score: 0 },
        { label: "Mostly connected", score: 1 },
        { label: "A little distant", score: 2 },
        { label: "Quite isolated", score: 3 }
      ]
    },
    {
      id: "q7",
      prompt: "How is your body feeling — energy, appetite, tension?",
      options: [
        { label: "Steady", score: 0 },
        { label: "Slightly off", score: 1 },
        { label: "Noticeably off", score: 2 },
        { label: "Heavily off", score: 3 }
      ]
    },
    {
      id: "q8",
      prompt: "When you imagine the next few weeks, what colors the picture?",
      options: [
        { label: "Curiosity", score: 0 },
        { label: "Mild uncertainty", score: 1 },
        { label: "Anxiousness", score: 2 },
        { label: "Heaviness", score: 3 }
      ]
    },
    {
      id: "q9",
      prompt: "How kind has your inner voice been to you lately?",
      options: [
        { label: "Kind and patient", score: 0 },
        { label: "Mostly fair", score: 1 },
        { label: "Often critical", score: 2 },
        { label: "Harsh much of the time", score: 3 }
      ]
    },
    {
      id: "q10",
      prompt: "Do you have a moment of stillness in your day?",
      options: [
        { label: "Yes, regularly", score: 0 },
        { label: "Sometimes", score: 1 },
        { label: "Rarely", score: 2 },
        { label: "Almost never", score: 3 }
      ]
    }
  ],
  bands: [
    {
      min: 0,
      max: 7,
      label: "Settled",
      headline: "Your inner weather is calm.",
      body: "Your responses suggest you're moving through the days with steadiness. Keep tending to the small rituals that keep you grounded — they're working.",
      suggestions: [
        "Notice one thing each day that genuinely felt good.",
        "Protect the routine that's currently serving you.",
        "Reach out to someone you care about — not because you need to, but because connection sustains calm."
      ]
    },
    {
      min: 8,
      max: 16,
      label: "Drifting",
      headline: "There's a low, steady pull beneath the surface.",
      body: "You're functioning, but something feels effortful. This is a useful moment to pause and ask what's quietly costing you energy.",
      suggestions: [
        "Try five minutes of slow breathing in the morning.",
        "Write down what's looping in your head — let the page hold it.",
        "Move your body gently, even briefly. Walks count."
      ]
    },
    {
      min: 17,
      max: 23,
      label: "Weighted",
      headline: "You're carrying more than is comfortable right now.",
      body: "Several signals point to elevated stress or low mood. This isn't a verdict — it's a gentle nudge to take yourself seriously.",
      suggestions: [
        "Name one person you trust and tell them how you're really doing.",
        "Lower the bar on what counts as a good day this week.",
        "Consider speaking with a therapist or counsellor for a structured check-in."
      ]
    },
    {
      min: 24,
      max: 30,
      label: "Overcast",
      headline: "Your responses suggest you're going through a hard stretch.",
      body: "What you're feeling is real, and it deserves real care. Reaching out to a professional is an act of self-respect, not failure.",
      suggestions: [
        "Speak with a mental health professional in the next week if you can.",
        "If you're in crisis, contact a local helpline or emergency service immediately.",
        "Tell one safe person what's going on, today."
      ]
    }
  ]
};
function QuizPage() {
  const quiz = sampleQuiz;
  const total = quiz.questions.length;
  const [index, setIndex] = reactExports.useState(0);
  const [answers, setAnswers] = reactExports.useState([]);
  const [done, setDone] = reactExports.useState(false);
  const progress = done ? 100 : Math.round(index / total * 100);
  const score = reactExports.useMemo(() => answers.reduce((s, v) => s + v, 0), [answers]);
  const band = reactExports.useMemo(() => {
    if (!done) return void 0;
    return quiz.bands.find((b) => score >= b.min && score <= b.max);
  }, [done, score, quiz.bands]);
  const handleAnswer = (optionScore) => {
    const next = [...answers, optionScore];
    setAnswers(next);
    if (index + 1 >= total) {
      setDone(true);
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
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative min-h-screen overflow-x-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(AmbientBackground, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SiteHeader, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "relative mx-auto max-w-3xl px-6 pb-24 pt-12 md:px-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3 flex items-center justify-between text-xs uppercase tracking-[0.2em] text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: done ? "Reflection" : `Question ${index + 1} of ${total}` }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-accent tabular-nums", children: [
            progress,
            "%"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-[2px] w-full overflow-hidden rounded-full bg-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-full rounded-full bg-gradient-aurora transition-all duration-700 ease-out", style: {
          width: `${progress}%`
        } }) })
      ] }),
      !done && current && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "animate-fade-in", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass relative overflow-hidden rounded-3xl p-8 shadow-elevated md:p-12", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -right-20 -top-20 h-60 w-60 rounded-full bg-gradient-aurora opacity-20 blur-3xl", "aria-hidden": true }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "relative font-display text-2xl font-light leading-snug text-foreground md:text-4xl", children: current.prompt }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative mt-10 grid gap-3 md:grid-cols-2", children: current.options.map((opt, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => handleAnswer(opt.score), className: "group relative overflow-hidden rounded-2xl border border-border bg-background/40 p-5 text-left transition hover:-translate-y-0.5 hover:border-primary/40 hover:bg-surface-elevated", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-aurora opacity-0 transition group-hover:opacity-[0.06]" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-base font-medium text-foreground", children: opt.label }),
              opt.description && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 text-sm text-muted-foreground", children: opt.description })
            ] })
          ] }, i)) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 flex items-center justify-between text-xs text-muted-foreground/70", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => index > 0 && (setIndex(index - 1), setAnswers(answers.slice(0, -1))), disabled: index === 0, className: "uppercase tracking-[0.2em] transition hover:text-foreground disabled:cursor-not-allowed disabled:opacity-30", children: "← Previous" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "italic", children: "There are no right answers here." })
        ] })
      ] }, current.id),
      done && band && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "animate-fade-in", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass relative overflow-hidden rounded-3xl p-8 shadow-elevated md:p-12", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 opacity-40", style: {
          background: "radial-gradient(ellipse at top, oklch(0.7 0.18 280 / 0.3), transparent 60%)"
        }, "aria-hidden": true }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs uppercase tracking-[0.25em] text-accent", children: "Your reflection" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-4 font-display text-4xl font-light leading-tight text-foreground md:text-5xl", children: band.headline }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 flex items-end gap-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-6xl font-light text-gradient-aurora", children: score }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs uppercase tracking-[0.2em] text-muted-foreground", children: [
                "out of ",
                total * 3
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-1 inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm text-foreground", children: band.label })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-8 text-lg leading-relaxed text-muted-foreground", children: band.body }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-10", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-4 text-xs uppercase tracking-[0.2em] text-accent", children: "Gentle next steps" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-3", children: band.suggestions.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex gap-3 rounded-2xl border border-border bg-background/40 p-4 text-sm text-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-aurora" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: s })
            ] }, i)) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8 rounded-2xl border border-border bg-background/30 p-5 text-xs italic leading-relaxed text-muted-foreground", children: "This is a self-reflection tool. It is not a medical diagnosis or a substitute for professional care. If something here resonates and feels heavy, please consider talking with a qualified mental health professional." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 flex flex-col gap-3 sm:flex-row", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: handleRestart, className: "inline-flex items-center justify-center rounded-full border border-border bg-surface px-6 py-3 text-sm text-foreground transition hover:border-primary/40", children: "Take it again" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "inline-flex items-center justify-center rounded-full bg-gradient-aurora px-6 py-3 text-sm font-medium text-primary-foreground glow-nebula transition hover:scale-[1.02]", children: "Return home" })
          ] })
        ] })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SiteFooter, {})
  ] });
}
export {
  QuizPage as component
};
