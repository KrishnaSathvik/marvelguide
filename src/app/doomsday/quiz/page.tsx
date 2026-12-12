import type { Metadata } from "next";
import { QuizPlayer } from "@/components/quiz/QuizPlayer";
import { Reveal } from "@/components/Reveal";
import { Crumb, Pager, SectionHead } from "@/components/ui";
import { quizNeighbors, readinessSet } from "@/lib/quiz/bank";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Avengers: Doomsday Quiz",
  description:
    "Find out if you are ready for Avengers: Doomsday. Questions on the Avengers, X-Men, Fantastic Four, the multiverse, Wakanda, and the confirmed cast. No movie plot.",
  path: "/doomsday/quiz",
});

export default function DoomsdayQuizPage() {
  const set = readinessSet();
  const step = quizNeighbors("/doomsday/quiz");
  return (
    <main>
      <section id="doomsday-quiz">
        <div className="wrap">
          <Reveal />
          <Crumb href="/quizzes" parent="Quizzes" label="Doomsday readiness" path="/doomsday/quiz" />
          <SectionHead
            icon="flame"
            kicker="No movie plot"
            title="Doomsday"
            accent="readiness"
            lede="A short test across the teams that lead into the movie. A miss points at a title already on this site. The comics round is optional and stays off the score."
          />
          <QuizPlayer
            quizId="readiness"
            questions={set.questions}
            tracks={set.tracks}
            recommendations={set.recommendations}
            bonus={set.bonus}
            sharePath="/doomsday/quiz"
            next={step.next}
          />
          <Pager prev={step.prev} next={step.next} />
        </div>
      </section>
    </main>
  );
}
