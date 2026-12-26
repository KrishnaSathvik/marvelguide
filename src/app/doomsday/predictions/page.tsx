import type { Metadata } from "next";
import { Predictions } from "@/components/quiz/Predictions";
import { SpoilerNote } from "@/components/SpoilerNote";
import { Crumb, Pager, SectionHead } from "@/components/ui";
import { SECRET_WARS_PREDICTIONS } from "@/lib/quiz/secret-wars";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Avengers: Secret Wars Predictions",
  description: "Will Doom die? Will Thor come back? Make your guesses for Avengers: Secret Wars and see how you did in December 2027.",
  path: "/doomsday/predictions",
});

export default function PredictionsPage() {
  return (
    <main>
      <SpoilerNote />
      <section id="doomsday-predictions">
        <div className="wrap">
          <Crumb href="/quizzes" parent="Quizzes" label="Secret Wars guesses" path="/doomsday/predictions" back="All quizzes" />
          <SectionHead
            title="What happens in"
            accent="Secret Wars?"
            lede="Make your guesses now and check them in December 2027. They're saved on this device, and you can change them any time."
          />
          <Predictions polls={SECRET_WARS_PREDICTIONS} />
          <Pager prev={{ href: "/doomsday/quiz", title: "Are you ready for Secret Wars?" }} next={{ href: "/quizzes", title: "All quizzes" }} />
        </div>
      </section>
    </main>
  );
}
