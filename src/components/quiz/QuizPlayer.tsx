"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Spoiler } from "@/components/Spoiler";
import type { Asked, Question, QuizLink, TrackSlice, WatchRec } from "@/lib/quiz/bank";
import { clearRun, readRun, recordAnswer, writeBest, writeDaily, writeRun, type SavedRun } from "@/lib/quiz/progress";
import { blurExplanation, isComicsQuestion, rankFor } from "@/lib/quiz/score";
import { SITE } from "@/lib/seo";

type Choice = Record<string, string>;
type Phase = SavedRun["phase"];

/** Keeps the top of the quiz card in view below the sticky header after the question changes. */
function scrollCardIntoView(el: HTMLElement | null) {
  if (!el) return;
  const header = document.querySelector<HTMLElement>(".topbar");
  const offset = (header?.getBoundingClientRect().bottom ?? 0) + 12;
  const top = el.getBoundingClientRect().top;
  if (top >= offset && top < window.innerHeight * 0.4) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: window.scrollY + top - offset, behavior: reduce ? "auto" : "smooth" });
}

/** A score someone shared: `?score=23-24`. */
function readSharedScore(): { correct: number; total: number } | null {
  const match = /^(\d{1,3})-(\d{1,3})$/.exec(new URLSearchParams(window.location.search).get("score") ?? "");
  if (!match) return null;
  const correct = Number(match[1]);
  const total = Number(match[2]);
  return total > 0 && correct <= total ? { correct, total } : null;
}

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
  const sig = [dailyDay ?? "", ...questions.map((q) => q.id)].join(",");
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [locked, setLocked] = useState(false);
  const [choices, setChoices] = useState<Choice>({});
  const [phase, setPhase] = useState<Phase>("main");
  const [bonusChoices, setBonusChoices] = useState<Choice>({});
  const [recorded, setRecorded] = useState(false);
  const [restored, setRestored] = useState(false);
  const [shared, setShared] = useState<{ correct: number; total: number } | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const moved = useRef(false);

  // Pick up an unfinished run in this tab (refresh mid-quiz), and a score someone shared in the link.
  useEffect(() => {
    const run = readRun(quizId, sig);
    if (run) {
      setIndex(run.index);
      setPhase(run.phase);
      setChoices(run.choices);
      setBonusChoices(run.bonusChoices);
      setPicked(run.picked);
      setLocked(run.locked);
      setRecorded(run.recorded);
    }
    setShared(readSharedScore());
    setRestored(true);
  }, [quizId, sig]);

  useEffect(() => {
    if (!restored) return;
    writeRun(quizId, { sig, index, phase, choices, bonusChoices, picked, locked, recorded });
  }, [restored, quizId, sig, index, phase, choices, bonusChoices, picked, locked, recorded]);

  useEffect(() => {
    if (!moved.current) return;
    moved.current = false;
    scrollCardIntoView(cardRef.current);
  }, [index, phase]);

  function reset() {
    clearRun(quizId);
    moved.current = true;
    setIndex(0);
    setPicked(null);
    setLocked(false);
    setChoices({});
    setBonusChoices({});
    setRecorded(false);
    setPhase("main");
  }

  const list = phase === "bonus" && bonus ? bonus : questions;
  const question = list[index];
  if (!question || phase === "done") {
    return (
      <div ref={cardRef}>
        <Results
          questions={questions}
          choices={choices}
          tracks={tracks}
          recommendations={recommendations}
          bonus={bonus}
          bonusChoices={bonusChoices}
          sharePath={sharePath}
          next={next}
          recorded={recorded}
          onRecord={() => {
            const correct = countCorrect(questions, choices);
            writeBest(quizId, correct, questions.length);
            if (dailyDay) writeDaily(dailyDay, correct, questions.length);
            setRecorded(true);
          }}
          onRetake={reset}
          onBonus={() => {
            moved.current = true;
            setPhase("bonus");
            setIndex(0);
            setPicked(null);
            setLocked(false);
          }}
        />
      </div>
    );
  }

  const correct = picked === question.correctOptionId;
  const last = index === list.length - 1;
  const answered = index + (locked ? 1 : 0);

  function lockIn() {
    if (!picked) return;
    const nextChoices = { ...(phase === "bonus" ? bonusChoices : choices), [question.id]: picked };
    if (phase === "bonus") setBonusChoices(nextChoices);
    else setChoices(nextChoices);
    // Saved now, so Mistake review has it even if the score screen is never reached.
    recordAnswer(question.id, picked === question.correctOptionId);
    setLocked(true);
  }

  function advance() {
    moved.current = true;
    if (!last) {
      setIndex((n) => n + 1);
      setPicked(null);
      setLocked(false);
      return;
    }
    setPhase("done");
  }

  return (
    <>
      {shared && phase === "main" && index === 0 && !locked && (
        <p className="q-shared">
          A friend scored <b>{shared.correct} of {shared.total}</b> ({rankFor(shared.correct, shared.total).title}).
          Your turn.
        </p>
      )}
      <article ref={cardRef} className="nc q-card" aria-live="polite">
        <div className="top">
          <small className="d">
            {"trackTitle" in question && question.trackTitle ? `${question.trackTitle} · ` : ""}
            {index + 1} / {list.length}
            {phase === "bonus" ? " · Comics bonus" : ""}
          </small>
          {isComicsQuestion(question) && <span className="tag theory">Comics</span>}
        </div>
        <div
          className="q-bar"
          role="progressbar"
          aria-label="Answered"
          aria-valuemin={0}
          aria-valuemax={list.length}
          aria-valuenow={answered}
        >
          <span style={{ width: `${(answered / list.length) * 100}%` }} />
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
    </>
  );
}

function countCorrect(questions: { id: string; correctOptionId: string }[], choices: Choice) {
  return questions.filter((q) => choices[q.id] === q.correctOptionId).length;
}

function Results({
  questions,
  choices,
  tracks,
  recommendations,
  bonus,
  bonusChoices,
  sharePath,
  next,
  recorded,
  onRecord,
  onRetake,
  onBonus,
}: {
  questions: Asked[];
  choices: Choice;
  tracks?: TrackSlice[];
  recommendations?: WatchRec[];
  bonus?: Question[];
  bonusChoices: Choice;
  sharePath: string;
  next?: QuizLink;
  recorded: boolean;
  onRecord: () => void;
  onRetake: () => void;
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
  const [shareText, setShareText] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!recorded) onRecord();
  }, [recorded, onRecord]);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2500);
    return () => clearTimeout(timer);
  }, [copied]);

  const weakNames = trackRows.filter((row) => weak.has(row.id)).map((row) => row.title);
  const line =
    recs.length > 0 && weakNames.length > 0
      ? `Worth another look: ${weakNames.slice(0, 2).join(" and ")}. Your rewatch list is below.`
      : rank.line;
  const missed = total - correct;
  const shareUrl = `${SITE.url}${sharePath}?score=${correct}-${total}`;

  async function share() {
    const trackLines = trackRows.map((row) => `${row.title}: ${row.correct}/${row.total}`).join("\n");
    const text = [`Marvel Guide · ${rank.title}`, `${correct} of ${total}`, trackLines, shareUrl]
      .filter(Boolean)
      .join("\n");
    setShareText("");
    // Phones get the share sheet. Everyone else (and anyone whose share sheet fails) gets a copy.
    const touch = window.matchMedia("(pointer: coarse)").matches;
    if (touch && typeof navigator.share === "function") {
      try {
        await navigator.share({ text });
        setShareNote("Shared.");
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") {
          setShareNote("Share closed. Tap again, or copy the text below.");
          setShareText(text);
          return;
        }
      }
    }
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setShareNote("Copied — paste it anywhere. The link carries your score, not the answers.");
    } catch {
      setShareNote("Copy this:");
      setShareText(text);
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
        {missed > 0 && (
          <p>
            {missed === 1 ? "Your miss is" : `Your ${missed} misses are`} saved in{" "}
            <Link href="/quizzes/review">Mistake review</Link>.
          </p>
        )}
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
          <button type="button" className="btn" onClick={share} aria-describedby="q-share-note">
            {copied ? "Copied ✓" : "Share score"}
          </button>
          <button type="button" className="btn" onClick={onRetake}>
            Retake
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
          {recs.length === 0 && missed > 0 && (
            <Link className="btn" href="/guide/watch">
              Watch guide
            </Link>
          )}
        </div>
        <p id="q-share-note" className="q-share-note" role="status" aria-live="polite">
          {shareNote}
        </p>
        {shareText && (
          <textarea
            className="q-share-text"
            readOnly
            rows={Math.min(8, shareText.split("\n").length + 1)}
            value={shareText}
            onFocus={(event) => event.currentTarget.select()}
          />
        )}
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
