import type { Metadata } from "next";
import Link from "next/link";
import { BestMark } from "@/components/quiz/BestMark";
import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/Reveal";
import { SectionHead } from "@/components/ui";
import { QUIZ_PAGES } from "@/lib/quiz/bank";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Marvel Quiz",
  description:
    "Free MCU trivia and an Avengers: Doomsday readiness quiz. Test the Infinity Saga, X-Men, Fantastic Four, Doctor Doom, and the multiverse. No account.",
  path: "/quizzes",
});

const packs = QUIZ_PAGES.filter((page) => page.kind === "pack" || page.kind === "mix");
const extras = QUIZ_PAGES.filter(
  (page) => page.kind === "hard" || page.kind === "daily" || page.kind === "challenges" || page.kind === "review",
);
const warmups = QUIZ_PAGES.filter((page) => page.kind === "easy");

export default function QuizzesPage() {
  return (
    <main>
      <section id="quiz-hub">
        <div className="wrap">
          <Reveal />
          <SectionHead
            icon="circle-help"
            kicker="Quiz hub"
            title="Are you ready for"
            accent="Doomsday?"
            lede="Start with the readiness test, or pick a category. No Doomsday plot. Scores stay on this device."
          />
          <Link href="/doomsday/quiz" className="nc quiz-flag">
            <div className="top">
              <small className="d">
                <Icon name="flame" /> Flagship
              </small>
              <BestMark id="readiness" />
            </div>
            <h2>Doomsday readiness</h2>
            <p>Avengers, the multiverse, the X-Men, the Fantastic Four, the New Avengers, and the confirmed cast. Comics are a bonus and do not change the score.</p>
          </Link>
          <h2 className="h3 rv">
            <small>Pick one</small>Choose a set
          </h2>
          <div className="grid g3">
            {packs.map((page) => (
              <Link key={page.slug} href={`/quizzes/${page.slug}`} className="nc quiz-card" id={`quiz-${page.slug}`}>
                <div className="top">
                  {page.kicker !== "Category" && <small className="d">{page.kicker}</small>}
                  <BestMark id={page.slug} />
                </div>
                <h3>{page.title}</h3>
                <p>{page.lede}</p>
              </Link>
            ))}
          </div>
          <h2 className="h3 rv">
            <small>Or</small>Another way
          </h2>
          <div className="grid g3">
            {extras.map((page) => (
              <Link key={page.slug} href={`/quizzes/${page.slug}`} className="nc quiz-card">
                <div className="top">
                  {page.kicker !== "Category" && <small className="d">{page.kicker}</small>}
                  <BestMark id={page.slug} />
                </div>
                <h3>{page.title}</h3>
                <p>{page.lede}</p>
              </Link>
            ))}
            <Link href="/doomsday/predictions" className="nc quiz-card">
              <small className="d">Before the movie</small>
              <h3>Doomsday predictions</h3>
              <p>Yes-or-no picks. Copy the card, then check it after you see the film. No fake vote totals.</p>
            </Link>
            {warmups.map((page) => (
              <Link key={page.slug} href={`/quizzes/${page.slug}`} className="nc quiz-card">
                <div className="top">
                  {page.kicker !== "Category" && <small className="d">{page.kicker}</small>}
                  <BestMark id={page.slug} />
                </div>
                <h3>{page.title}</h3>
                <p>{page.lede}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
