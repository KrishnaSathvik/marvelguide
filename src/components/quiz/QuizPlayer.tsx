"use client";

import Link from "next/link";
import { useState } from "react";
import { Spoiler } from "@/components/Spoiler";
import type { Asked, Question, QuizLink, TrackSlice, WatchRec } from "@/lib/quiz/bank";
import { applyAnswers, writeBest, writeDaily } from "@/lib/quiz/progress";
import { blurExplanation, isComicsQuestion, rankFor } from "@/lib/quiz/score";
import { SITE } from "@/lib/seo";

type Choice = Record<string, string>;

export function QuizPlayer({
  quizId,
  questions,
  tracks,
  recommendations,
  bonus,
  dailyDay,
  sharePath,
  next,
}: {
  quizId: string;
  questions: Asked[];
  tracks?: TrackSlice[];
  recommendations?: WatchRec[];
  bonus?: Question[];
  /** Set on the daily quiz so the score is stored against that UTC day. */
  dailyDay?: string;
  sharePath: string;
  next?: QuizLink;
}) {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [locked, setLocked] = useState(false);
  const [choices, setChoices] = useState<Choice>({});
  const [phase, setPhase] = useState<"main" | "bonus" | "done">("main");
  const [bonusChoices, setBonusChoices] = useState<Choice>({});

  const list = phase === "bonus" && bonus ? bonus : questions;
  const question = list[index];
  if (!question || phase === "done") {
    return (
      <Results
        quizId={quizId}
        questions={questions}
        choices={choices}
        tracks={tracks}
        recommendations={recommendations}
        bonus={bonus}
        bonusChoices={bonusChoices}
        dailyDay={dailyDay}
        sharePath={sharePath}
        next={next}
        onBonus={() => {
          setPhase("bonus");
          setIndex(0);
          setPicked(null);
          setLocked(false);
        }}
      />
    );
  }

  const correct = picked === question.correctOptionId;
  const last = index === list.length - 1;

  function lockIn() {
    if (!picked) return;
    const next = { ...(phase === "bonus" ? bonusChoices : choices), [question.id]: picked };
    if (phase === "bonus") setBonusChoices(next);
    else setChoices(next);
    setLocked(true);
  }

  function advance() {
    if (!last) {
      setIndex((n) => n + 1);
      setPicked(null);
      setLocked(false);
      return;
    }
    setPhase("done");
  }

  return (
    <article className="nc q-card" aria-live="polite">
      <div className="top">
        <small className="d">
          {"trackTitle" in question && question.trackTitle ? `${question.trackTitle} · ` : ""}
          {index + 1} / {list.length}
          {phase === "bonus" ? " · Comics bonus" : ""}
        </small>
        {isComicsQuestion(question) && <span className="tag theory">Comics</span>}
      </div>
      <div className="q-bar" aria-hidden="true">
        <span style={{ width: `${(index / list.length) * 100}%` }} />
      </div>
      <h2 className="q-ask">{question.question}</h2>
      <div className="q-opts" role="radiogroup" aria-label="Answers">
        {question.options.map((option) => {
          let mark = "";
          if (locked && option.id === question.correctOptionId) mark = " good";
          else if (locked && option.id === picked) mark = " bad";
          else if (!locked && option.id === picked) mark = " on";
          return (
            <button
              key={option.id}
              type="button"
              className={`q-opt${mark}`}
              role="radio"
              aria-checked={picked === option.id}
              disabled={locked}
              onClick={() => setPicked(option.id)}
            >
              <b>{option.id}</b>
              <span>{option.text}</span>
            </button>
          );
        })}
      </div>
      {locked ? (
        <>
          <p className="q-mark">{correct ? "That's the one." : "Not that one."}</p>
          {blurExplanation(question) ? (
            <Spoiler>
              <p>{question.explanation}</p>
            </Spoiler>
          ) : (
            <p>{question.explanation}</p>
          )}
          <button type="button" className="btn red" onClick={advance}>
            {last ? "See your score" : "Next question"}
          </button>
        </>
      ) : (
        <button type="button" className="btn red" disabled={!picked} onClick={lockIn}>
          Check
        </button>
      )}
    </article>
  );
}

function countCorrect(questions: { id: string; correctOptionId: string }[], choices: Choice) {
  return questions.filter((q) => choices[q.id] === q.correctOptionId).length;
}

function Results({
  quizId,
  questions,
  choices,
  tracks,
  recommendations,
  bonus,
  bonusChoices,
  dailyDay,
  sharePath,
  next,
  onBonus,
}: {
  quizId: string;
  questions: Asked[];
  choices: Choice;
  tracks?: TrackSlice[];
  recommendations?: WatchRec[];
  bonus?: Question[];
  bonusChoices: Choice;
  dailyDay?: string;
  sharePath: string;
  next?: QuizLink;
  onBonus: () => void;
}) {
  const correct = countCorrect(questions, choices);
  const total = questions.length;
  const rank = rankFor(correct, total);
  const trackRows =
    tracks?.map((track) => {
      const slice = questions.filter((q) => track.questionIds.includes(q.id));
      return { ...track, correct: countCorrect(slice, choices), total: slice.length };
    }) ?? [];
  const weak = new Set(trackRows.filter((row) => row.correct < row.total).map((row) => row.id));
  const recs = (recommendations ?? []).filter((rec) => weak.has(rec.trackId));
  const bonusPlayed = bonus && Object.keys(bonusChoices).length > 0;
  const bonusCorrect = bonus ? countCorrect(bonus, bonusChoices) : 0;
  const [shareNote, setShareNote] = useState("");

  const pairs = questions.map((q) => ({ id: q.id, correct: choices[q.id] === q.correctOptionId }));
  const [saved] = useState(() => {
    applyAnswers(pairs);
    if (bonus && bonusPlayed) {
      applyAnswers(bonus.map((q) => ({ id: q.id, correct: bonusChoices[q.id] === q.correctOptionId })));
    }
    writeBest(quizId, correct, total);
    if (dailyDay) writeDaily(dailyDay, correct, total);
    return true;
  });
  void saved;

  const weakNames = trackRows.filter((row) => weak.has(row.id)).map((row) => row.title);
  const line =
    trackRows.length > 0 && weakNames.length > 0
      ? `Worth another look: ${weakNames.slice(0, 2).join(" and ")}.`
      : rank.line;

  async function share() {
    const trackLines = trackRows.map((row) => `${row.title}: ${row.correct}/${row.total}`).join("\n");
    const text = [`Marvel Guide · ${rank.title}`, `${correct} of ${total}`, trackLines, `${SITE.url}${sharePath}`]
      .filter(Boolean)
      .join("\n");
    try {
      if (navigator.share) {
        await navigator.share({ text });
        setShareNote("Shared.");
        return;
      }
    } catch {
      return;
    }
    try {
      await navigator.clipboard.writeText(text);
      setShareNote("Copied. The card has the score, not the answers.");
    } catch {
      setShareNote(text);
    }
  }

  const watcherPrompt = `Give me a five-minute recap before Avengers: Doomsday covering ${
    weakNames.length ? weakNames.join(", ") : "the MCU stories that lead into the movie"
  }. No Doomsday plot spoilers.`;

  return (
    <div className="q-results">
      <article className="nc">
        <small className="d">Your score</small>
        <h2 className="q-ask">{rank.title}</h2>
        <p className="q-num">
          <b>{correct}</b>
          <span>of {total}</span>
        </p>
        <p>{line}</p>
        {trackRows.length > 0 && (
          <ul className="q-tracks">
            {trackRows.map((row) => (
              <li key={row.id}>
                <span>{row.title}</span>
                <b>
                  {row.correct}/{row.total}
                </b>
              </li>
            ))}
          </ul>
        )}
        {bonusPlayed && bonus && (
          <p>
            Comics bonus: {bonusCorrect} of {bonus.length}. It stays off the main score.
          </p>
        )}
        <div className="q-actions">
          {next && (
            <Link className="btn red" href={next.href}>
              {next.href === "/quizzes" ? "Quiz hub" : `Next: ${next.title}`}
            </Link>
          )}
          <button type="button" className="btn" onClick={share}>
            Share score
          </button>
          <button
            type="button"
            className="btn yellow"
            onClick={() => window.dispatchEvent(new CustomEvent("mg-open-chat", { detail: watcherPrompt }))}
          >
            Ask the Watcher
          </button>
          {!bonusPlayed && bonus && bonus.length > 0 && (
            <button type="button" className="btn" onClick={onBonus}>
              Comics bonus
            </button>
          )}
        </div>
        {shareNote && <p className="src">{shareNote}</p>}
      </article>
      {recs.length > 0 && (
        <div>
          <h3 className="h3">Your Doomsday rewatch</h3>
          <div className="grid g3">
            {recs.map((rec) => (
              <Link key={rec.href + rec.trackId} href={rec.href} className="nc quiz-card">
                <small className="d">Rewatch</small>
                <h3>{rec.title}</h3>
                <p>{rec.why}</p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
