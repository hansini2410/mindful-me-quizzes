export type QuizOption = {
  label: string;
  description?: string;
  score: number;
};

export type QuizQuestion = {
  id: string;
  prompt: string;
  options: QuizOption[];
};

export type ResultBand = {
  min: number;
  max: number;
  label: string;
  headline: string;
  body: string;
  suggestions: string[];
};

export type Quiz = {
  id: string;
  title: string;
  description: string;
  estimatedMinutes: number;
  questions: QuizQuestion[];
  bands: ResultBand[];
};

export const sampleQuiz: Quiz = {
  id: "inner-orbit",
  title: "Inner Orbit",
  description:
    "A gentle, ten-question check-in on how your mind has been moving these last two weeks.",
  estimatedMinutes: 6,
  questions: [
    {
      id: "q1",
      prompt: "When you wake up, what is the first thing you usually notice?",
      options: [
        { label: "A quiet readiness", description: "I feel reasonably grounded.", score: 0 },
        { label: "A faint hum of tasks", description: "My mind starts listing things.", score: 1 },
        { label: "A weight in my chest", description: "It takes effort to begin.", score: 2 },
        { label: "A scattered pull", description: "I'm pulled in several directions at once.", score: 3 },
      ],
    },
    {
      id: "q2",
      prompt: "How easily can you focus on something for fifteen minutes?",
      options: [
        { label: "Easily", score: 0 },
        { label: "With small effort", score: 1 },
        { label: "Only sometimes", score: 2 },
        { label: "Rarely right now", score: 3 },
      ],
    },
    {
      id: "q3",
      prompt: "How often have small moments brought you genuine pleasure recently?",
      options: [
        { label: "Most days", score: 0 },
        { label: "A few times a week", score: 1 },
        { label: "Once or twice", score: 2 },
        { label: "Almost never", score: 3 },
      ],
    },
    {
      id: "q4",
      prompt: "What does your sleep feel like lately?",
      options: [
        { label: "Restful", score: 0 },
        { label: "A little uneven", score: 1 },
        { label: "Often interrupted", score: 2 },
        { label: "Difficult to come by", score: 3 },
      ],
    },
    {
      id: "q5",
      prompt: "When a worry arrives, how does it usually move?",
      options: [
        { label: "It passes through", score: 0 },
        { label: "It lingers a while", score: 1 },
        { label: "It loops for hours", score: 2 },
        { label: "It stays for days", score: 3 },
      ],
    },
    {
      id: "q6",
      prompt: "How connected do you feel to the people around you?",
      options: [
        { label: "Warmly connected", score: 0 },
        { label: "Mostly connected", score: 1 },
        { label: "A little distant", score: 2 },
        { label: "Quite isolated", score: 3 },
      ],
    },
    {
      id: "q7",
      prompt: "How is your body feeling — energy, appetite, tension?",
      options: [
        { label: "Steady", score: 0 },
        { label: "Slightly off", score: 1 },
        { label: "Noticeably off", score: 2 },
        { label: "Heavily off", score: 3 },
      ],
    },
    {
      id: "q8",
      prompt: "When you imagine the next few weeks, what colors the picture?",
      options: [
        { label: "Curiosity", score: 0 },
        { label: "Mild uncertainty", score: 1 },
        { label: "Anxiousness", score: 2 },
        { label: "Heaviness", score: 3 },
      ],
    },
    {
      id: "q9",
      prompt: "How kind has your inner voice been to you lately?",
      options: [
        { label: "Kind and patient", score: 0 },
        { label: "Mostly fair", score: 1 },
        { label: "Often critical", score: 2 },
        { label: "Harsh much of the time", score: 3 },
      ],
    },
    {
      id: "q10",
      prompt: "Do you have a moment of stillness in your day?",
      options: [
        { label: "Yes, regularly", score: 0 },
        { label: "Sometimes", score: 1 },
        { label: "Rarely", score: 2 },
        { label: "Almost never", score: 3 },
      ],
    },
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
        "Reach out to someone you care about — not because you need to, but because connection sustains calm.",
      ],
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
        "Move your body gently, even briefly. Walks count.",
      ],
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
        "Consider speaking with a therapist or counsellor for a structured check-in.",
      ],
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
        "Tell one safe person what's going on, today.",
      ],
    },
  ],
};
