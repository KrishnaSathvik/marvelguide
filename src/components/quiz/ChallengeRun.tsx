"use client";

import { useState } from "react";
import type { Challenge } from "@/lib/quiz/bank";
import { writeBest } from "@/lib/quiz/progress";
import { normAnswer, rankFor, shuffle } from "@/lib/quiz/score";

type RoundResult = { id: string; correct: boolean };

export function ChallengeRun({ challenges }: { challenges: Challenge[] }) {
  const [index, setIndex] = useState(0);
  const [results, setResults] = useState<RoundResult[]>([]);
  const challenge = challenges[index];
  if (!challenge)
    return <ChallengeScore challenges={challenges} results={results} />;

  function finish(correct: boolean) {
    const next = [...results, { id: challenge.id, correct }];
    setResults(next);
    setIndex((n) => n + 1);
  }

  return (
    <article className="nc q-card">
      <div className="top">
        <small className="d">
          {index + 1} of {challenges.length}
        </small>
        <span className="tag soft">{labelFor(challenge.type)}</span>
      </div>
      <h2 className="q-ask">{challenge.prompt}</h2>
      <Round key={challenge.id} challenge={challenge} onDone={finish} />
    </article>
  );
}

function labelFor(type: Challenge["type"]): string {
  switch (type) {
    case "sequence":
      return "In order";
    case "matching":
      return "Match";
    case "progressive_clues":
      return "Clues";
    case "multi_select":
      return "Select all";
    case "true_false":
      return "True or false";
    default: {
      const leftover: never = type;
      return leftover;
    }
  }
}

function Round({
  challenge,
  onDone,
}: {
  challenge: Challenge;
  onDone: (correct: boolean) => void;
}) {
  switch (challenge.type) {
    case "sequence":
      return <Sequence challenge={challenge} onDone={onDone} />;
    case "matching":
      return <Matching challenge={challenge} onDone={onDone} />;
    case "progressive_clues":
      return <Clues challenge={challenge} onDone={onDone} />;
    case "multi_select":
      return <Multi challenge={challenge} onDone={onDone} />;
    case "true_false":
      return <TrueFalse challenge={challenge} onDone={onDone} />;
    default: {
      const leftover: never = challenge;
      return leftover;
    }
  }
}

function Sequence({
  challenge,
  onDone,
}: {
  challenge: Extract<Challenge, { type: "sequence" }>;
  onDone: (correct: boolean) => void;
}) {
  const [pool, setPool] = useState(() => {
    const mixed = shuffle(challenge.items, challenge.id);
    if (
      mixed.join("|") === challenge.correctOrder.join("|") &&
      mixed.length > 1
    ) {
      const swap = mixed[0];
      mixed[0] = mixed[1];
      mixed[1] = swap;
    }
    return mixed;
  });
  const [order, setOrder] = useState<string[]>([]);
  const [checked, setChecked] = useState(false);
  const right = order.join("|") === challenge.correctOrder.join("|");

  return (
    <>
      <ol className="q-order">
        {order.length === 0 && (
          <li className="q-empty">Tap a title to place it first.</li>
        )}
        {order.map((item, i) => (
          <li key={item}>
            <button
              type="button"
              className="q-opt"
              disabled={checked}
              onClick={() => undo(item)}
            >
              <b>{i + 1}</b>
              <span>{item}</span>
            </button>
          </li>
        ))}
      </ol>
      <div className="q-opts">
        {pool.map((item) => (
          <button
            key={item}
            type="button"
            className="q-opt"
            disabled={checked}
            onClick={() => place(item)}
          >
            <span>{item}</span>
          </button>
        ))}
      </div>
      {checked ? (
        <Done
          correct={right}
          explanation={challenge.explanation}
          onDone={() => onDone(right)}
        />
      ) : (
        <button
          type="button"
          className="btn red"
          disabled={pool.length > 0}
          onClick={() => setChecked(true)}
        >
          Check
        </button>
      )}
    </>
  );

  function place(item: string) {
    setOrder((current) => [...current, item]);
    setPool((current) => current.filter((name) => name !== item));
  }
  function undo(item: string) {
    setOrder((current) => current.filter((name) => name !== item));
    setPool((current) => [...current, item]);
  }
}

function Matching({
  challenge,
  onDone,
}: {
  challenge: Extract<Challenge, { type: "matching" }>;
  onDone: (correct: boolean) => void;
}) {
  const [left, setLeft] = useState<string | null>(null);
  const [pairs, setPairs] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);
  const rights = shuffle(
    challenge.pairs.map((pair) => pair.right),
    `${challenge.id}:right`,
  );
  const complete = Object.keys(pairs).length === challenge.pairs.length;
  const right = challenge.pairs.every(
    (pair) => pairs[pair.left] === pair.right,
  );

  return (
    <>
      <p className="src">
        {left
          ? `Now tap the match for ${left}.`
          : "Tap a name, then tap its match."}
      </p>
      <div className="q-match">
        <div className="q-opts">
          {challenge.pairs.map((pair) => (
            <button
              key={pair.left}
              type="button"
              className={`q-opt${pairs[pair.left] ? " on" : ""}${left === pair.left ? " on" : ""}`}
              disabled={checked || Boolean(pairs[pair.left])}
              onClick={() => setLeft(pair.left)}
            >
              <span>{pair.left}</span>
            </button>
          ))}
        </div>
        <div className="q-opts">
          {rights.map((name) => {
            const used = Object.values(pairs).includes(name);
            return (
              <button
                key={name}
                type="button"
                className={`q-opt${used ? " on" : ""}`}
                disabled={checked || used || !left}
                onClick={() => {
                  if (!left) return;
                  setPairs((current) => ({ ...current, [left]: name }));
                  setLeft(null);
                }}
              >
                <span>{name}</span>
              </button>
            );
          })}
        </div>
      </div>
      {checked ? (
        <Done
          correct={right}
          explanation={challenge.explanation}
          onDone={() => onDone(right)}
        />
      ) : (
        <button
          type="button"
          className="btn red"
          disabled={!complete}
          onClick={() => setChecked(true)}
        >
          Check matches
        </button>
      )}
    </>
  );
}

function Clues({
  challenge,
  onDone,
}: {
  challenge: Extract<Challenge, { type: "progressive_clues" }>;
  onDone: (correct: boolean) => void;
}) {
  const [shown, setShown] = useState(1);
  const [guess, setGuess] = useState("");
  const [note, setNote] = useState("");
  const [solved, setSolved] = useState(false);
  const hit = challenge.acceptedAnswers.some(
    (answer) => normAnswer(answer) === normAnswer(guess),
  );

  return (
    <>
      <ol className="q-clues">
        {challenge.clues.slice(0, shown).map((clue) => (
          <li key={clue}>{clue}</li>
        ))}
      </ol>
      {solved ? (
        <Done
          correct
          explanation={`You had it on clue ${shown} of ${challenge.clues.length}.`}
          onDone={() => onDone(true)}
        />
      ) : (
        <>
          <label className="q-guess">
            <span className="src">Your guess</span>
            <input
              value={guess}
              onChange={(event) => setGuess(event.target.value)}
              autoComplete="off"
            />
          </label>
          <div className="q-actions">
            <button
              type="button"
              className="btn red"
              disabled={!guess.trim()}
              onClick={() => {
                if (hit) setSolved(true);
                else
                  setNote(
                    "Not yet. Take another clue, or try a different name.",
                  );
              }}
            >
              That&apos;s my guess
            </button>
            {shown < challenge.clues.length && (
              <button
                type="button"
                className="btn"
                onClick={() => {
                  setShown((n) => n + 1);
                  setNote("");
                }}
              >
                Give me another clue
              </button>
            )}
            {shown === challenge.clues.length && !hit && (
              <button
                type="button"
                className="btn"
                onClick={() => onDone(false)}
              >
                Skip
              </button>
            )}
          </div>
          {note && <p>{note}</p>}
        </>
      )}
    </>
  );
}

function Multi({
  challenge,
  onDone,
}: {
  challenge: Extract<Challenge, { type: "multi_select" }>;
  onDone: (correct: boolean) => void;
}) {
  const [picked, setPicked] = useState<string[]>([]);
  const [checked, setChecked] = useState(false);
  const right =
    picked.length === challenge.correctAnswers.length &&
    challenge.correctAnswers.every((name) => picked.includes(name));

  return (
    <>
      <div className="q-opts">
        {challenge.options.map((option) => {
          const on = picked.includes(option);
          const good = checked && challenge.correctAnswers.includes(option);
          const bad =
            checked && on && !challenge.correctAnswers.includes(option);
          return (
            <button
              key={option}
              type="button"
              className={`q-opt${on ? " on" : ""}${good ? " good" : ""}${bad ? " bad" : ""}`}
              aria-pressed={on}
              disabled={checked}
              onClick={() =>
                setPicked((current) =>
                  current.includes(option)
                    ? current.filter((name) => name !== option)
                    : [...current, option],
                )
              }
            >
              <span>{option}</span>
            </button>
          );
        })}
      </div>
      {checked ? (
        <Done
          correct={right}
          explanation={challenge.explanation}
          onDone={() => onDone(right)}
        />
      ) : (
        <button
          type="button"
          className="btn red"
          disabled={picked.length === 0}
          onClick={() => setChecked(true)}
        >
          Check
        </button>
      )}
    </>
  );
}

function TrueFalse({
  challenge,
  onDone,
}: {
  challenge: Extract<Challenge, { type: "true_false" }>;
  onDone: (correct: boolean) => void;
}) {
  const [picked, setPicked] = useState<boolean | null>(null);
  const right = picked === challenge.correctAnswer;

  return picked === null ? (
    <div className="q-actions">
      <button type="button" className="btn" onClick={() => setPicked(true)}>
        True
      </button>
      <button type="button" className="btn" onClick={() => setPicked(false)}>
        False
      </button>
    </div>
  ) : (
    <Done
      correct={right}
      explanation={challenge.explanation}
      onDone={() => onDone(right)}
    />
  );
}

function Done({
  correct,
  explanation,
  onDone,
}: {
  correct: boolean;
  explanation: string;
  onDone: () => void;
}) {
  return (
    <>
      <p className="q-mark">{correct ? "That's the one." : "Not that one."}</p>
      <p>{explanation}</p>
      <button type="button" className="btn red" onClick={onDone}>
        Next
      </button>
    </>
  );
}

function ChallengeScore({
  challenges,
  results,
}: {
  challenges: Challenge[];
  results: RoundResult[];
}) {
  const correct = results.filter((row) => row.correct).length;
  const rank = rankFor(correct, challenges.length);
  const [saved] = useState(() => {
    writeBest("challenges", correct, challenges.length);
    return true;
  });
  void saved;
  return (
    <div className="q-results">
      <article className="nc">
        <small className="d">Your score</small>
        <h2 className="q-ask">
          {rank.title}
          <span className="r">
            {" "}
            {correct} of {challenges.length}
          </span>
        </h2>
        <p>{rank.line}</p>
      </article>
    </div>
  );
}
