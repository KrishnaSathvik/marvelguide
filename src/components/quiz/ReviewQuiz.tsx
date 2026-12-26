"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { QuizPlayer } from "@/components/quiz/QuizPlayer";
import type { Question, QuizLink } from "@/lib/quiz/bank";
import { readWrong } from "@/lib/quiz/progress";

export function ReviewQuiz({ questions, next }: { questions: Question[]; next?: QuizLink }) {
  const [misses, setMisses] = useState<Question[] | null>(null);

  useEffect(() => {
    const load = () => {
      const ids = new Set(readWrong());
      setMisses(questions.filter((q) => ids.has(q.id)));
    };
    load();
    // Coming back with the browser's Back button can restore an old copy of this page.
    const onShow = (event: PageTransitionEvent) => event.persisted && load();
    addEventListener("pageshow", onShow);
    return () => removeEventListener("pageshow", onShow);
  }, [questions]);

  if (!misses) return <p className="lede">Loading.</p>;
  if (misses.length === 0) {
    return (
      <article className="nc">
        <h2 className="q-ask">Nothing to fix</h2>
        <p>When you miss a question, it shows up here.</p>
        <Link className="btn red" href="/doomsday/quiz">
          Play the main quiz
        </Link>
      </article>
    );
  }

  return <QuizPlayer quizId="review" questions={misses} sharePath="/quizzes/review" next={next} />;
}
