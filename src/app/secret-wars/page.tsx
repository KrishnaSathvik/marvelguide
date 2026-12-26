import type { Metadata } from "next";
import Image from "next/image";
import { SpoilerGate } from "@/components/Spoiler";
import { Crumb, Pager, SectionHead } from "@/components/ui";
import { YoutubePlay } from "@/components/YoutubePlay";
import { AFTER_DOOMSDAY, COMICS_STORY, COMICS_VS_MOVIE, KNOWN, KNOWN_ART } from "@/content/secret-wars-story";
import { SECRET_WARS_VIDEOS } from "@/content/secret-wars-videos";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Avengers: Secret Wars Release Date, Story and Comics Explained",
  description:
    "Everything we know about Avengers: Secret Wars, out December 17, 2027: how Doomsday sets it up, who is confirmed, when filming starts, and the comics behind it.",
  path: "/secret-wars",
});

export default function SecretWarsPage() {
  return (
    <main className="secret-wars">
      <section>
        <div className="wrap">
          <Crumb href="/" parent="Home" label="Secret Wars" path="/secret-wars" />
          <SectionHead
            title="Avengers:"
            accent="Secret Wars"
            lede="The next Avengers movie comes out December 17, 2027. It picks up right where Doomsday ends, and it's the end of the Multiverse Saga."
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
            <figure className="shot">
              <Image src={KNOWN_ART.src} alt={KNOWN_ART.alt} width={KNOWN_ART.w} height={KNOWN_ART.h} sizes="(max-width: 900px) 100vw, 480px" />
              <figcaption>{KNOWN_ART.cap}</figcaption>
            </figure>
          </div>

          <h2 className="h3" id="after">
            How Doomsday sets it up
          </h2>
          <div className="grid g3">
            {AFTER_DOOMSDAY.map((chapter) => (
              <article key={chapter.id} id={chapter.id} className="box">
                <h3>{chapter.title}</h3>
                {chapter.paras.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </article>
            ))}
          </div>

          <h2 className="h3" id="comics">
            The comics behind it
          </h2>
          <p className="lede">
            Marvel has done a Secret Wars story twice, in 1984 and 2015. The movies take the most from the 2015 one, but nobody has said
            the next movie will end the same way.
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
            <div className="chapters sw-comics">
              {COMICS_STORY.map((chapter) => (
                <article key={chapter.id} id={chapter.id}>
                  <figure>
                    <Image src={chapter.art.src} alt={chapter.art.alt} width={chapter.art.w} height={chapter.art.h} sizes="(max-width: 860px) 100vw, 520px" />
                    <figcaption>{chapter.art.cap}</figcaption>
                  </figure>
                  <div>
                    <h4>{chapter.title}</h4>
                    {chapter.paras.map((para) => (
                      <p key={para}>{para}</p>
                    ))}
                  </div>
                </article>
              ))}
            </div>
            <h3 className="h4" id="watch">
              Rather watch it?
            </h3>
            <div className="sw-videos">
              {SECRET_WARS_VIDEOS.map((video) => (
                <article key={video.id}>
                  <h4>{video.title}</h4>
                  <YoutubePlay id={video.id} title={video.title} />
                  {video.by && <small>{video.by} on YouTube</small>}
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
