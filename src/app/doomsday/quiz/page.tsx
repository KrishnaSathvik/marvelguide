import type { Metadata } from "next";
import { QuizPlayer } from "@/components/quiz/QuizPlayer";
import { SpoilerNote } from "@/components/SpoilerNote";
import { Crumb, Pager, SectionHead } from "@/components/ui";
import { secretWarsSet } from "@/lib/quiz/secret-wars";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Are You Ready for Secret Wars? The Avengers: Doomsday Quiz",
  description: "15 questions on what happened in Avengers: Doomsday and what it means for Secret Wars. Contains spoilers.",
  path: "/doomsday/quiz",
});

const NEXT = { href: "/doomsday/predictions", title: "Secret Wars guesses" };

export default function SecretWarsQuizPage() {
  const set = secretWarsSet();
  return (
    <main>
      <SpoilerNote />
      <section id="doomsday-quiz">
        <div className="wrap">
          <Crumb href="/quizzes" parent="Quizzes" label="Are you ready for Secret Wars?" path="/doomsday/quiz" back="All quizzes" />
          <SectionHead
            title="Are you ready for"
            accent="Secret Wars?"
            lede="15 questions on what happened in Doomsday and what comes next. Watch the movie first."
          />
          <QuizPlayer
            quizId="secret-wars"
            questions={set.questions}
            tracks={set.tracks}
            recommendations={set.recommendations}
            sharePath="/doomsday/quiz"
            next={NEXT}
          />
          <Pager prev={{ href: "/quizzes", title: "All quizzes" }} next={NEXT} />
        </div>
      </section>
    </main>
  );
}
