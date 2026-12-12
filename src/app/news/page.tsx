import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/Reveal";
import { Card, RumorCard } from "@/components/news/Card";
import { Pager } from "@/components/ui";
import { NEWS, type NewsItem } from "@/content";

export const metadata: Metadata = pageMeta({
  title: "News",
  description:
    "The latest Avengers: Doomsday news, sourced and labelled Official, Canon, Confirmed, Report, Rumor, or Theory.",
  path: "/news",
});

const section = (s: NewsItem["section"]) => NEWS.filter((n) => n.section === s);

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
            Latest news
          </span>
          <h1 className="h2 rv">
            Breaking: <span className="r">the final countdown</span>
          </h1>
          <p className="lede rv">
            The world premiere streams Monday, December 14. This week also brought a new clip, a Doom and Sue
            tease, and Joe Russo's answer that there is one Victor. The trailer, the Magneto spot, and the Brand
            New Day stinger are below. What those scenes mean is on the <Link href="/guide/doom">Doom</Link> step
            of the guide.
          </p>

          <div className="news desk">
            {section("latest").map((n) => (
              <Card key={n.id} n={n} />
            ))}
          </div>

          <h2 className="h3 rv">
            <small>Dates, length, money</small>Release watch
          </h2>
          <div className="news desk">
            {section("release").map((n) => (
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
          <Pager prev={{ href: "/posters", title: "Posters" }} next={{ href: "/faq", title: "FAQ" }} />
        </div>
      </section>
    </main>
  );
}
