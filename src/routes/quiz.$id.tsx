import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { AmbientBackground } from "@/components/AmbientBackground";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { QuizRunner } from "@/components/QuizRunner";
import { supabase } from "@/integrations/supabase/client";
import type { Quiz } from "@/data/sampleQuiz";

export const Route = createFileRoute("/quiz/$id")({
  component: QuizByIdPage,
});

function QuizByIdPage() {
  const { id } = Route.useParams();
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    supabase
      .from("quizzes")
      .select("id,title,description,estimated_minutes,questions,bands")
      .eq("id", id)
      .eq("status", "approved")
      .maybeSingle()
      .then(({ data }) => {
        if (!data) {
          setMissing(true);
          return;
        }
        setQuiz({
          id: data.id,
          title: data.title,
          description: data.description,
          estimatedMinutes: data.estimated_minutes,
          questions: data.questions as Quiz["questions"],
          bands: data.bands as Quiz["bands"],
        });
      });
  }, [id]);

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <AmbientBackground />
      <SiteHeader />
      <main className="relative px-6 pb-24 pt-12 md:px-10">
        {missing && (
          <div className="mx-auto max-w-md text-center">
            <h1 className="font-display text-2xl text-foreground">Quiz not found</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              It may have been removed or hasn't been approved yet.
            </p>
            <Link
              to="/quizzes"
              className="mt-6 inline-flex rounded-full bg-gradient-aurora px-5 py-2.5 text-sm text-primary-foreground"
            >
              Back to community
            </Link>
          </div>
        )}
        {quiz && (
          <>
            <div className="mx-auto mb-8 max-w-3xl">
              <h1 className="font-display text-3xl font-light text-foreground md:text-4xl">
                {quiz.title}
              </h1>
              <p className="mt-2 text-sm text-muted-foreground">{quiz.description}</p>
            </div>
            <QuizRunner quiz={quiz} quizId={id} />
          </>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
