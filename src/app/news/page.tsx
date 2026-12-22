import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/Reveal";
import { Card, RumorCard } from "@/components/news/Card";
import { NEWS, type NewsItem } from "@/content";

export const metadata: Metadata = pageMeta({
  title: "News",
  description:
    "Sourced reports on the finished opening weekend, what Doomsday left for Secret Wars, and the claims that did not hold.",
  path: "/news",
});

const section = (s: NewsItem["section"]) => NEWS.filter((n) => n.section === s);

const RELEASE_ORDER = [
  "news-opening",
  "news-boxoffice",
  "news-thanks",
  "news-presales",
  "news-runtime",
  "news-release",
  "news-rating",
  "news-premiere",
  "news-locked",
];

const releaseCards = () =>
  section("release").slice().sort((a, b) => {
    const ai = RELEASE_ORDER.indexOf(a.id);
    const bi = RELEASE_ORDER.indexOf(b.id);
    return (ai === -1 ? RELEASE_ORDER.length : ai) - (bi === -1 ? RELEASE_ORDER.length : bi);
  });

export default function NewsPage() {
  const theories = NEWS.filter((n) => n.tag === "Theory" && n.section !== "debunked");
  const visionquest = section("visionquest").filter((n) => n.tag !== "Theory");

  return (
    <main>
      <section id="latest" className="newspage">
        <div className="wrap">
          <Reveal />
          <span className="kicker rv" style={{ background: "var(--red)" }}>
            <Icon name="zap" />
            Sourced
          </span>
          <h1 className="h2 rv">
            Reports, <span className="r">labeled</span>
          </h1>
          <p className="lede rv">
            Every card has a source and a tag: Official, Canon, Report, Rumor, or Theory. Secret Wars notes are
            first. Opening weekend is under that. Ending spoilers stay hidden until you tap them.
          </p>

          <h2 className="h3 rv">
            <small>December 17, 2027</small>The road to Secret Wars
          </h2>
          <div className="alert rv">
            <Icon name="eye" />
            Spoilers for how Doomsday ends are hidden. Tap a striped box to reveal
          </div>
          <div className="news desk">
            {section("secretwars").map((n) => (
              <Card key={n.id} n={n} />
            ))}
          </div>

          <h2 className="h3 rv">
            <small>The movie is in theaters</small>Opening weekend
          </h2>
          <div className="news desk">
            {releaseCards().map((n) => (
              <Card key={n.id} n={n} />
            ))}
          </div>

          <h2 className="h3 rv">
            <small>Trailers, clips, the campaign</small>Before release
          </h2>
          <div className="news desk">
            {section("latest").map((n) => (
              <Card key={n.id} n={n} />
            ))}
          </div>

          <h2 className="h3 rv">
            <small>Now on Disney+</small>Endgame: Encore
          </h2>
          <div className="alert rv">
            <Icon name="eye" />
            Spoilers for the new Encore scenes are hidden. Tap a striped box to reveal
          </div>
          <div className="news desk">
            {section("encore").map((n) => (
              <Card key={n.id} n={n} />
            ))}
            {section("crisis").map((n) => (
              <Card key={n.id} n={n} />
            ))}
          </div>

          <h2 className="h3 rv">
            <small>Episode 8 “Forever”</small>The VisionQuest finale
          </h2>
          <div className="alert rv">
            <Icon name="eye" />
            Spoilers for VisionQuest and the Doomsday tease are hidden. Tap a striped box to reveal
          </div>
          <div className="news">
            {visionquest.map((n) => (
              <Card key={n.id} n={n} />
            ))}
          </div>

          <h2 className="h3 rv">
            <small>Short readings</small>Fan theories
          </h2>
          <p className="lede rv">
            The short version. The longer readings are on the <Link href="/guide/doom">Doom</Link> step.
          </p>
          <div className="news">
            {theories.map((n) => (
              <Card key={n.id} n={n} />
            ))}
          </div>

          <h2 className="h3 rv">
            <small>Reports and leaks</small>The rumor mill
          </h2>
          <div className="rumors">
            {section("rumors").map((n) => (
              <RumorCard key={n.id} n={n} />
            ))}
          </div>

          <h2 className="h3 rv">
            <small>Claims to drop</small>Cleared up
          </h2>
          <div className="news desk">
            {section("debunked").map((n) => (
              <Card key={n.id} n={n} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
