"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { QuizPlayer } from "@/components/quiz/QuizPlayer";
import type { Question, QuizLink } from "@/lib/quiz/bank";
import { readWrong } from "@/lib/quiz/progress";

export function ReviewQuiz({ questions, next }: { questions: Question[]; next?: QuizLink }) {
  const [misses, setMisses] = useState<Question[] | null>(null);

  useEffect(() => {
    const ids = new Set(readWrong());
    setMisses(questions.filter((q) => ids.has(q.id)));
  }, [questions]);

  if (!misses) return <p className="lede">Checking this device.</p>;
  if (misses.length === 0) {
    return (
      <article className="nc">
        <h2 className="q-ask">Nothing in the pile</h2>
        <p>Miss a question and it shows up here. The readiness test is the place to start.</p>
        <Link className="btn red" href="/doomsday/quiz">
          Doomsday readiness
        </Link>
      </article>
    );
  }

  return <QuizPlayer quizId="review" questions={misses} sharePath="/quizzes/review" next={next} />;
}
