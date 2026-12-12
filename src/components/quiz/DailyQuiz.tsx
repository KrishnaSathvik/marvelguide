"use client";

import { useEffect, useState } from "react";
import { QuizPlayer } from "@/components/quiz/QuizPlayer";
import type { Question, QuizLink } from "@/lib/quiz/bank";
import { readDaily } from "@/lib/quiz/progress";
import { shuffle } from "@/lib/quiz/score";

export function DailyQuiz({ questions, next }: { questions: Question[]; next?: QuizLink }) {
  const [day, setDay] = useState<string | null>(null);
  const [earlier, setEarlier] = useState<string | null>(null);

  useEffect(() => {
    const today = new Date().toISOString().slice(0, 10);
    setDay(today);
    const saved = readDaily();
    if (saved && saved.day === today) setEarlier(`${saved.correct} of ${saved.total}`);
  }, []);

  if (!day) return <p className="lede">Loading today&apos;s set.</p>;

  return (
    <>
      {earlier && <p className="lede">You already scored {earlier} today. You can run it again.</p>}
      <QuizPlayer
        quizId="daily"
        questions={shuffle(questions, `daily:${day}`).slice(0, 5)}
        dailyDay={day}
        sharePath="/quizzes/daily"
        next={next}
      />
    </>
  );
}
