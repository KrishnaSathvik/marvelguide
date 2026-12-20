import type { Metadata } from "next";
import { Predictions } from "@/components/quiz/Predictions";
import { Reveal } from "@/components/Reveal";
import { Crumb, Pager, SectionHead } from "@/components/ui";
import { PREDICTIONS, quizNeighbors } from "@/lib/quiz/bank";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Avengers: Doomsday Predictions",
  description:
    "Yes-or-no guesses for Avengers: Doomsday, saved on your device. The movie is out. Nothing here is scored, and there is no public tally.",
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
            kicker="Your guesses"
            title="Doomsday"
            accent="predictions"
            lede="The movie is out. Picks you already saved stay on this device, and you can still change them. Nothing here is scored, and the answers are not filled in for you."
          />
          <Predictions polls={PREDICTIONS} />
          <Pager {...quizNeighbors("/doomsday/predictions")} />
        </div>
      </section>
    </main>
  );
}
