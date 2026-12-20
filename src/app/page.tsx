import type { Metadata } from "next";
import Link from "next/link";
import { Countdown } from "@/components/Countdown";
import { HeroSearch } from "@/components/HeroSearch";
import { Icon } from "@/components/Icon";
import { YoutubePlay } from "@/components/YoutubePlay";
import { HOME_VIDEO } from "@/content/secret-wars-videos";
import { HOME_POSTERS } from "@/lib/poster-pages";
import { pageMeta } from "@/lib/seo";

const HOME_TITLE = "The Road to Avengers: Secret Wars · Marvel Guide";
const home = pageMeta({
  description:
    "The road to Avengers: Secret Wars on December 17, 2027. What is known, what to watch, and the comics behind the movie.",
  path: "/",
});

export const metadata: Metadata = {
  ...home,
  title: { absolute: HOME_TITLE },
  openGraph: { ...home.openGraph, title: HOME_TITLE },
  twitter: { ...home.twitter, title: HOME_TITLE },
};

const SECRET_WARS = new Date("2027-12-17T00:00:00");

export default function HomePage() {
  return (
    <main>
      <section id="hero" className="hero">
        <div className="speed" />
        <div className="wrap hero-grid">
          <h1>
            <span className="l1">The road to Avengers:</span>
            <span className="l2">Secret Wars</span>
          </h1>
          <div className="hero-posters">
            <figure className="tall">
              <img
                src={HOME_POSTERS.tall.src}
                alt={HOME_POSTERS.tall.alt}
                width={HOME_POSTERS.tall.w}
                height={HOME_POSTERS.tall.h}
              />
            </figure>
            <figure className="wide">
              <img
                src={HOME_POSTERS.wide.src}
                alt={HOME_POSTERS.wide.alt}
                width={HOME_POSTERS.wide.w}
                height={HOME_POSTERS.wide.h}
              />
            </figure>
          </div>
          <div className="hero-copy">
            <HeroSearch />
            <Countdown
              target={SECRET_WARS}
              doneValue="NOW"
              doneLabel="In theaters"
              ariaLabel="Time until Avengers: Secret Wars on December 17, 2027"
            />
            <div className="facts">
              <div className="fact">
                <Icon name="calendar" />
                <b>Dec 17, 2027</b>
              </div>
              <div className="fact">
                <Icon name="layers" />
                <b>Phase 6 · Multiverse Saga</b>
              </div>
              <div className="fact">
                <Icon name="clapperboard" />
                <b>The next Avengers movie</b>
              </div>
              <div className="fact">
                <Icon name="ticket" />
                <b>Doomsday is in theaters</b>
              </div>
            </div>
            <div className="ctas">
              <Link className="btn red" href="/secret-wars">
                <Icon name="crown" />
                Explore Secret Wars
              </Link>
              <Link className="btn yellow" href="/guide/watch?list=weekend">
                <Icon name="book-open" />
                What to watch
              </Link>
            </div>
          </div>
        </div>
        <div className="wrap">
          <figure className="home-video">
            <figcaption>
              <small>{HOME_VIDEO.by}</small>
              <b>{HOME_VIDEO.title}</b>
            </figcaption>
            <YoutubePlay id={HOME_VIDEO.id} title={HOME_VIDEO.title} />
          </figure>
        </div>
      </section>
    </main>
  );
}
