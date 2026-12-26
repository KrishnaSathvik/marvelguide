import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";
import { ChallengeRun } from "@/components/quiz/ChallengeRun";
import { DailyQuiz } from "@/components/quiz/DailyQuiz";
import { QuizPlayer } from "@/components/quiz/QuizPlayer";
import { ReviewQuiz } from "@/components/quiz/ReviewQuiz";
import { Crumb, Pager, SectionHead } from "@/components/ui";
import { CHALLENGES, QUESTIONS, QUIZ_PAGES, findQuizPage, questionsFor, quizAlias, quizNeighbors, readinessSet, type QuizLink } from "@/lib/quiz/bank";
import { SECRET_WARS_QUESTIONS } from "@/lib/quiz/secret-wars";
import { pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return [
    ...QUIZ_PAGES.map((page) => ({ slug: page.slug })),
    { slug: "x-men-legacy" },
    { slug: "doctor-doom-comics" },
  ];
}

export async function generateMetadata({ params }: PageProps<"/quizzes/[slug]">): Promise<Metadata> {
  const page = findQuizPage((await params).slug);
  if (!page) return {};
  return {
    ...pageMeta({
      title: page.seoTitle,
      description: page.seoDescription,
      path: `/quizzes/${page.slug}`,
    }),
    ...(page.kind === "review" ? { robots: { index: false, follow: true } } : {}),
  };
}

export default function QuizSlugPage({ params }: PageProps<"/quizzes/[slug]">) {
  return (
    <main>
      <Suspense fallback={<section><div className="wrap" style={{ minHeight: "60vh" }} /></section>}>
        <QuizRoute params={params} />
      </Suspense>
    </main>
  );
}

async function QuizRoute({ params }: { params: PageProps<"/quizzes/[slug]">["params"] }) {
  const slug = (await params).slug;
  const alias = quizAlias(slug);
  if (alias) redirect(`/quizzes/${alias}`);
  const page = findQuizPage(slug);
  if (!page) notFound();
  const questions = questionsFor(page);
  const step = quizNeighbors(`/quizzes/${page.slug}`);

  return (
    <section id={`quiz-${page.slug}`}>
      <div className="wrap">
        <Crumb href="/quizzes" parent="Quizzes" label={page.title} path={`/quizzes/${page.slug}`} back="All quizzes" />
        <SectionHead title={page.title} lede={page.lede} />
        {page.kind === "readiness" && <Before next={step.next} />}
        {page.kind === "daily" && <DailyQuiz questions={QUESTIONS} next={step.next} />}
        {page.kind === "review" && <ReviewQuiz questions={[...QUESTIONS, ...SECRET_WARS_QUESTIONS]} next={step.next} />}
        {page.kind === "challenges" && <ChallengeRun challenges={CHALLENGES} next={step.next} />}
        {questions.length > 0 && (
          <QuizPlayer quizId={page.slug} questions={questions} sharePath={`/quizzes/${page.slug}`} next={step.next} />
        )}
        <Pager prev={step.prev} next={step.next} />
      </div>
    </section>
  );
}

/** The spoiler-free test for people who haven't seen Doomsday, with a list of what to rewatch. */
function Before({ next }: { next: QuizLink }) {
  const set = readinessSet();
  return (
    <QuizPlayer
      quizId="readiness"
      questions={set.questions}
      tracks={set.tracks}
      recommendations={set.recommendations}
      bonus={set.bonus}
      sharePath="/quizzes/before-doomsday"
      next={next}
    />
  );
}
