import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Art } from "@/components/Art";
import { AskButton } from "@/components/AskButton";
import { Countdown } from "@/components/Countdown";
import { HeroSearch } from "@/components/HeroSearch";
import { NEWS, newsDate } from "@/content";
import { chatAvailability } from "@/lib/chat/config";
import { pageMeta } from "@/lib/seo";

const TITLE = "Marvel Guide: Doomsday Explained and the Road to Secret Wars";
const home = pageMeta({
  description:
    "A simple fan guide to Marvel. The Avengers: Doomsday ending explained, who's left, what to watch next, and the latest Secret Wars news.",
  path: "/",
});

export const metadata: Metadata = {
  ...home,
  title: { absolute: TITLE },
  openGraph: { ...home.openGraph, title: TITLE },
  twitter: { ...home.twitter, title: TITLE },
};

const SECRET_WARS = new Date("2027-12-17T00:00:00");

const SEEN = [
  { href: "/doomsday/explained", art: "char-doom", alt: "Doctor Doom", title: "The ending explained", text: "What happened, and what the credits scenes mean." },
  { href: "/doomsday/fates", art: "char-steve", alt: "Steve Rogers", title: "Who's left?", text: "Who lived, who died and who Doom took." },
  { href: "/guide/doom", art: "enc-villain-row-doom", alt: "Doctor Doom in his mask", title: "Why Doom did it", text: "His family, his grudge, and that face." },
  { href: "/doomsday/reviews", art: "film-avengers-doomsday", alt: "Avengers: Doomsday poster", title: "Reviews and box office", text: "What people think, and how much it has made." },
];

const NOT_SEEN = [
  { href: "/guide/story", title: "The story so far", text: "From Endgame to Doomsday in nine short chapters." },
  { href: "/guide/watch", title: "What to watch", text: "Six titles for one weekend, or the full list." },
  { href: "/guide/characters", title: "Who's in it", text: "Every announced hero, and where to meet them first." },
];

export default function HomePage() {
  const [lead, ...rest] = NEWS;
  const chat = chatAvailability().open;
  return (
    <main>
      <section className="home-hero">
        <div className="wrap">
          <div>
            <h1>
              <small>The road to Avengers:</small>
              <span>Secret Wars</span>
            </h1>
            <p className="say">
              Doomsday changed everything. Here is what happened, who&apos;s left, and what comes next, in plain words.
            </p>
            <Countdown target={SECRET_WARS} ariaLabel="Time until Avengers: Secret Wars on December 17, 2027" />
            <div className="acts">
              <Link className="btn yellow" href="/doomsday/explained">
                Explain the ending
              </Link>
              <Link className="btn" href="/secret-wars">
                What is Secret Wars?
              </Link>
            </div>
            <HeroSearch />
          </div>
          <figure className="art-side">
            <Image
              src="/sw/sw4-textless.webp"
              alt="Doctor Doom on his throne as God Emperor, from the Secret Wars comic"
              width={666}
              height={1024}
              priority
              sizes="(max-width: 859px) 100vw, 580px"
            />
          </figure>
        </div>
      </section>

      <section className="home-block">
        <div className="wrap">
          <div className="hd">
            <h2>Just saw Doomsday?</h2>
            <p>These pages give the movie away.</p>
          </div>
          <div className="links4">
            {SEEN.map((c) => (
              <Link key={c.href} className="go pic" href={c.href}>
                <Art artKey={c.art} alt={c.alt} label="" icon="film" sizes="(max-width: 620px) 100vw, 290px" />
                <b>{c.title}</b>
                <span>{c.text}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="home-block">
        <div className="wrap">
          <div className="hd">
            <h2>Latest news</h2>
            <Link href="/news">All news</Link>
          </div>
          <div className="home-news">
            <Link className="lead-story" href={`/news#${lead.id}`}>
              <Image
                src="/rdj/xmas-gift.webp"
                alt="Doctor Doom holding a wrapped Christmas gift"
                width={1080}
                height={1080}
                sizes="(max-width: 900px) 100vw, 640px"
              />
              <h3>Doom&apos;s Christmas list is here</h3>
              <time dateTime={lead.date}>{newsDate(lead)}</time>
              <p>Robert Downey Jr. posted four Doom drawings, and one is a wish list with close to 90 Marvel names.</p>
            </Link>
            <ul>
              {rest.slice(0, 5).map((n) => (
                <li key={n.id}>
                  <Link href={`/news#${n.id}`}>
                    <b>{n.title}</b>
                    <time dateTime={n.date}>{newsDate(n)}</time>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="home-block">
        <div className="wrap">
          <div className="hd">
            <h2>Haven&apos;t seen it yet?</h2>
            <p>No spoilers for the movie here.</p>
          </div>
          <div className="links3">
            {NOT_SEEN.map((c) => (
              <Link key={c.href} className="go" href={c.href}>
                <b>{c.title}</b>
                <span>{c.text}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="home-block">
        <div className="wrap">
          <div className="hd">
            <h2>More Marvel</h2>
          </div>
          <div className="links3">
            <Link className="go" href="/mcu/basics/what-is-the-mcu">
              <b>MCU Explained</b>
              <span>New here? Every movie, hero, villain and universe.</span>
            </Link>
            <Link className="go" href="/quizzes">
              <b>Marvel quiz</b>
              <span>Test yourself, or guess what happens in Secret Wars.</span>
            </Link>
            {chat ? (
              <AskButton className="go">
                <b>Ask the Watcher</b>
                <span>Our AI guide answers any Marvel question.</span>
              </AskButton>
            ) : (
              <Link className="go" href="/faq">
                <b>Questions and answers</b>
                <span>Short answers to what fans ask most.</span>
              </Link>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
