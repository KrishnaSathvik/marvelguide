import type { Metadata } from "next";
import Link from "next/link";
import { Art } from "@/components/Art";
import { BestMark } from "@/components/quiz/BestMark";
import { SectionHead } from "@/components/ui";
import { QUIZ_PAGES, type QuizKind, type QuizPageInfo } from "@/lib/quiz/bank";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Marvel Quizzes: Secret Wars, Avengers, X-Men and More",
  description:
    "Free Marvel quizzes for every kind of fan. Find out if you're ready for Secret Wars, play today's five questions, or pick your favorite team.",
  path: "/quizzes",
});

const of = (...kinds: QuizKind[]) => QUIZ_PAGES.filter((page) => kinds.includes(page.kind));

function QuizCard({ page }: { page: QuizPageInfo }) {
  return (
    <Link href={`/quizzes/${page.slug}`} className={page.pic ? "go pic" : "go"} id={`quiz-${page.slug}`}>
      {page.pic && <Art artKey={page.pic.art} alt={page.pic.alt} sizes="(max-width: 1039px) 50vw, 390px" />}
      <b>{page.title}</b>
      <span>{page.lede}</span>
      <BestMark id={page.slug} />
    </Link>
  );
}

export default function QuizzesPage() {
  return (
    <main>
      <section id="quiz-hub">
        <div className="wrap">
          <SectionHead title="Marvel" accent="quizzes" lede="Quick, free, and no sign-up. Your scores stay on this device." />
          <div className="quizlead">
            <Link href="/doomsday/quiz" className="go yellow">
              <b>Are you ready for Secret Wars?</b>
              <span>15 questions on what happened in Doomsday and what comes next. Has spoilers.</span>
              <BestMark id="secret-wars" />
            </Link>
            <Link href="/doomsday/predictions" className="go">
              <b>What happens in Secret Wars?</b>
              <span>Make your guesses now and check them in December 2027. Has spoilers.</span>
            </Link>
          </div>
          <h2 className="h3">Pick a topic</h2>
          <p className="lede">Nothing here gives Doomsday away.</p>
          <div className="quizgrid">
            {of("pack", "mix").map((page) => (
              <QuizCard key={page.slug} page={page} />
            ))}
          </div>
          <h2 className="h3">More ways to play</h2>
          <div className="quizgrid">
            {of("daily", "easy", "hard", "challenges", "readiness", "review").map((page) => (
              <QuizCard key={page.slug} page={page} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
