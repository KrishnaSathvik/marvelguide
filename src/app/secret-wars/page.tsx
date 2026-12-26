import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SpoilerGate } from "@/components/Spoiler";
import { SpoilerNote } from "@/components/SpoilerNote";
import { Crumb, Pager, SectionHead } from "@/components/ui";
import { YoutubePlay } from "@/components/YoutubePlay";
import { AFTER_DOOMSDAY, COMICS_STORY, COMICS_VS_MOVIE, KNOWN, type StoryChapter } from "@/content/secret-wars-story";
import { SECRET_WARS_VIDEOS } from "@/content/secret-wars-videos";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Avengers: Secret Wars Release Date, Story and Comics Explained",
  description:
    "Everything we know about Avengers: Secret Wars, out December 17, 2027: how Doomsday sets it up, who is confirmed, when filming starts, and the comics behind it.",
  path: "/secret-wars",
});

/** Enough to get the story. The rest are one tap away on YouTube. */
const VIDEOS = SECRET_WARS_VIDEOS.slice(0, 4);

/** The one picture above the comics gate: Doom on his throne. */
const POWER = AFTER_DOOMSDAY.find((chapter) => chapter.art)?.art;

function Chapter({ chapter }: { chapter: StoryChapter }) {
  return (
    <article id={chapter.id} className="box">
      <h3>{chapter.title}</h3>
      {chapter.art && (
        <figure className={chapter.art.tall ? "shot tall" : "shot"}>
          <Image src={chapter.art.src} alt={chapter.art.alt} width={chapter.art.w} height={chapter.art.h} sizes="(max-width: 800px) 100vw, 800px" />
          <figcaption>{chapter.art.cap}</figcaption>
        </figure>
      )}
      {chapter.paras.map((para) => (
        <p key={para}>{para}</p>
      ))}
    </article>
  );
}

export default function SecretWarsPage() {
  return (
    <main className="secret-wars">
      <SpoilerNote>
        <b>Spoilers ahead.</b> This page gives away how Doomsday ends. The comics stay hidden until you ask for them.
      </SpoilerNote>
      <section>
        <div className="wrap">
          <Crumb href="/" parent="Home" label="Secret Wars" path="/secret-wars" />
          <SectionHead
            title="Avengers:"
            accent="Secret Wars"
            lede="The next Avengers movie opens December 17, 2027. It picks up right where Doomsday ends, and it finishes the Multiverse Saga."
          />

          <h2 className="h3" id="known">
            What we know
          </h2>
          <div className="known-row">
            <dl className="known">
              {KNOWN.map((k) => (
                <div key={k.h}>
                  <dt>{k.h}</dt>
                  <dd>{k.p}</dd>
                </div>
              ))}
            </dl>
            {POWER && (
              <figure className="shot">
                <Image src={POWER.src} alt={POWER.alt} width={POWER.w} height={POWER.h} sizes="(max-width: 900px) 100vw, 380px" />
                <figcaption>{POWER.cap}</figcaption>
              </figure>
            )}
          </div>
          <p className="lede">
            See the <Link href="/news">latest news</Link>, or <Link href="/doomsday/predictions">make your own guesses</Link>.
          </p>

          <h2 className="h3" id="after">
            How Doomsday sets it up
          </h2>
          <div className="grid g3">
            {AFTER_DOOMSDAY.map((chapter) => (
              <Chapter key={chapter.id} chapter={{ ...chapter, art: undefined }} />
            ))}
          </div>
          <p className="lede">
            Want the whole story? Read <Link href="/doomsday/explained">the ending explained</Link>.
          </p>

          <h2 className="h3" id="comics">
            The comics behind it
          </h2>
          <p className="lede">
            Marvel has told a Secret Wars story twice, in 1984 and 2015. The movies borrow the most from 2015. Nobody has said the next
            movie will end the same way.
          </p>
          <SpoilerGate kind="comics">
            <h3 className="h4" id="compare">
              How the movie is different so far
            </h3>
            <div className="compare">
              {COMICS_VS_MOVIE.map((row) => (
                <article key={row.h}>
                  <h4>{row.h}</h4>
                  <p>
                    <b>2015 comic</b>
                    {row.comic}
                  </p>
                  <p>
                    <b>Movie</b>
                    {row.movie}
                  </p>
                </article>
              ))}
            </div>
            <h3 className="h4">The story in the comics</h3>
            <div className="explain">
              {COMICS_STORY.map((chapter) => (
                <Chapter key={chapter.id} chapter={chapter} />
              ))}
            </div>
            <h3 className="h4" id="watch">
              Rather watch it?
            </h3>
            <div className="sw-videos">
              {VIDEOS.map((video) => (
                <article key={video.id}>
                  <h4>{video.title}</h4>
                  <YoutubePlay id={video.id} title={video.title} />
                  <small>{video.by} on YouTube</small>
                </article>
              ))}
            </div>
          </SpoilerGate>

          <Pager prev={{ href: "/doomsday/reviews", title: "Reviews and box office" }} next={{ href: "/news", title: "News" }} />
        </div>
      </section>
    </main>
  );
}
