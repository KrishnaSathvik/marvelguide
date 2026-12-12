import type { Metadata } from "next";
import { Predictions } from "@/components/quiz/Predictions";
import { Reveal } from "@/components/Reveal";
import { Crumb, Pager, SectionHead } from "@/components/ui";
import { PREDICTIONS, quizNeighbors } from "@/lib/quiz/bank";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Avengers: Doomsday Predictions",
  description:
    "Make yes-or-no predictions for Avengers: Doomsday before it opens. Saved on your device, with no public tally and no spoilers.",
  path: "/doomsday/predictions",
});

export default function PredictionsPage() {
  return (
    <main>
      <section id="doomsday-predictions">
        <div className="wrap">
          <Reveal />
          <Crumb href="/quizzes" parent="Quizzes" label="Predictions" path="/doomsday/predictions" />
          <SectionHead
            icon="crown"
            kicker="Before the movie"
            title="Doomsday"
            accent="predictions"
            lede="These are guesses, not trivia. Copy the card and check it after December 18. Nothing here is scored, and there is no public tally."
          />
          <Predictions polls={PREDICTIONS} />
          <Pager {...quizNeighbors("/doomsday/predictions")} />
        </div>
      </section>
    </main>
  );
}
