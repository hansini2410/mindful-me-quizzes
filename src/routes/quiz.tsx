import { createFileRoute } from "@tanstack/react-router";
import { AmbientBackground } from "@/components/AmbientBackground";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { QuizRunner } from "@/components/QuizRunner";
import { sampleQuiz } from "@/data/sampleQuiz";

export const Route = createFileRoute("/quiz")({
  head: () => ({
    meta: [
      { title: "Inner Orbit Check-in — Aethera" },
      {
        name: "description",
        content: "A calm, ten-question mental wellbeing check-in. Private and unhurried.",
      },
    ],
  }),
  component: QuizPage,
});

function QuizPage() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <AmbientBackground />
      <SiteHeader />
      <main className="relative px-6 pb-24 pt-12 md:px-10">
        <QuizRunner quiz={sampleQuiz} />
      </main>
      <SiteFooter />
    </div>
  );
}
