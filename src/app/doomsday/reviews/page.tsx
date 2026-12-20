import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";
import { Crumb, Pager, SectionHead } from "@/components/ui";
import { REVIEW_SNAPSHOT } from "@/content/release";
import { doomsdayStepLabel } from "@/lib/routes";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Avengers: Doomsday Reviews and Box Office",
  description:
    "Saturday evening snapshot of Avengers: Doomsday reviews and box office: Tomatometer, audience, CinemaScore, opening day, and the unfinished weekend. Dated December 19, 2026.",
  path: "/doomsday/reviews",
});

const SNAP = REVIEW_SNAPSHOT;

export default function ReviewsPage() {
  const cards: { label: string; value: string; detail: string; href?: string; source?: string }[] = [
    SNAP.critics,
    SNAP.audience,
    SNAP.metacritic,
    SNAP.gap,
    SNAP.cinemascore,
    SNAP.posttrak,
    SNAP.previews,
    SNAP.friday,
    SNAP.openingDay,
    SNAP.international,
    SNAP.worldwide,
    SNAP.weekend,
  ];
  return (
    <main>
      <section>
        <div className="wrap">
          <Reveal />
          <Crumb href="/doomsday/explained" parent="Doomsday" label={doomsdayStepLabel("/doomsday/reviews")} path="/doomsday/reviews" />
          <SectionHead
            icon="gauge"
            kicker={SNAP.retrieved}
            title="Reviews and"
            accent="box office"
            lede={`${SNAP.asOf}. These numbers will change as the weekend fills in.`}
          />
          <div className="statgrid">
            {cards.map((card) => (
              <article key={card.label} className="stat">
                <span>{card.label}</span>
                <b>{card.value}</b>
                <p>{card.detail}</p>
                {card.href && card.source ? (
                  <a href={card.href} target="_blank" rel="noopener noreferrer">
                    {card.source}
                  </a>
                ) : card.source ? (
                  <em>{card.source}</em>
                ) : null}
              </article>
            ))}
          </div>
          <p className="why">
            <b>How to read the Tomatometer.</b> {`${SNAP.critics.value} means that share of reviews were counted positive. It is not a score out of 100. Metacritic is the one scored out of 100. The ${SNAP.gap.value}-point gap is how far the critics and the audience disagree.`}
          </p>
          <Pager prev={{ href: "/doomsday/fates", title: "Where is everyone now?" }} next={{ href: "/secret-wars", title: "Secret Wars" }} />
        </div>
      </section>
    </main>
  );
}
