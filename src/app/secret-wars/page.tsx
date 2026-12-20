import type { Metadata } from "next";
import { SpoilerGate } from "@/components/Spoiler";
import { Crumb, Pager, SectionHead } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { YoutubePlay } from "@/components/YoutubePlay";
import { AFTER_DOOMSDAY, COMICS_STORY, COMICS_VS_MOVIE, type StoryChapter } from "@/content/secret-wars-story";
import { SECRET_WARS_VIDEOS } from "@/content/secret-wars-videos";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "The Road to Avengers: Secret Wars",
  description:
    "What Avengers: Doomsday left behind, how that leads to Avengers: Secret Wars, and the 1984 and 2015 Secret Wars comics.",
  path: "/secret-wars",
});

function Chapter({ chapter, n }: { chapter: StoryChapter; n: number }) {
  return (
    <article id={chapter.id} className="box">
      <small>{String(n).padStart(2, "0")}</small>
      <h2>{chapter.title}</h2>
      {chapter.art && (
        <figure className={chapter.art.tall ? "shot tall" : "shot"}>
          <img src={chapter.art.src} alt={chapter.art.alt} />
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
      <section>
        <div className="wrap">
          <Reveal />
          <Crumb href="/" parent="Home" label="Secret Wars" path="/secret-wars" />
          <SectionHead
            icon="crown"
            kicker="Avengers: Secret Wars"
            title="The road to"
            accent="Secret Wars"
            lede="December 17, 2027. What the last movie left behind, and the comics story the next one is talking to."
          />

          <h2 className="h3" id="after">
            After Doomsday
          </h2>
          <div className="explain">
            {AFTER_DOOMSDAY.map((chapter, i) => (
              <Chapter key={chapter.id} chapter={chapter} n={i + 1} />
            ))}
          </div>

          <h2 className="h3" id="comics">
            The Secret Wars comics
          </h2>
          <SpoilerGate kind="comics">
            <div className="explain">
              <article className="box" id="compare">
                <small>01</small>
                <h2>Comics and the movie</h2>
                {COMICS_VS_MOVIE.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </article>
              {COMICS_STORY.map((chapter, i) => (
                <Chapter key={chapter.id} chapter={chapter} n={i + 2} />
              ))}
            </div>
            <h2 className="h3" id="watch">
              Watch
            </h2>
            <div className="sw-videos">
              {SECRET_WARS_VIDEOS.map((video) => (
                <article key={video.id}>
                  <h3>{video.title}</h3>
                  {video.by ? <small>{video.by}</small> : null}
                  <YoutubePlay id={video.id} title={video.title} />
                </article>
              ))}
            </div>
          </SpoilerGate>

          <Pager prev={{ href: "/doomsday/reviews", title: "Reviews" }} next={{ href: "/mcu/basics/what-is-the-mcu", title: "MCU Explained" }} />
        </div>
      </section>
    </main>
  );
}
