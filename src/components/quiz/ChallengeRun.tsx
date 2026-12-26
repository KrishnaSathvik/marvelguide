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
  if (!challenge) {
    return (
      <ChallengeScore
        challenges={challenges}
        results={results}
        onRetake={() => {
          setResults([]);
          setIndex(0);
        }}
      />
    );
  }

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

function Round({ challenge, onDone }: { challenge: Challenge; onDone: (correct: boolean) => void }) {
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
    if (mixed.join("|") === challenge.correctOrder.join("|") && mixed.length > 1) {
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
        {order.length === 0 && <li className="q-empty">Tap a title to place it first.</li>}
        {order.length > 0 && !checked && <li className="q-empty">Tap a title in the list to take it back.</li>}
        {order.map((item, i) => (
          <li key={item}>
            <button
              type="button"
              className={`q-opt${checked ? (item === challenge.correctOrder[i] ? " good" : " bad") : ""}`}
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
          <button key={item} type="button" className="q-opt" disabled={checked} onClick={() => place(item)}>
            <span>{item}</span>
          </button>
        ))}
      </div>
      {checked ? (
        <Done
          correct={right}
          explanation={challenge.explanation}
          answer={{ title: "The right order", lines: challenge.correctOrder, ordered: true }}
          onDone={() => onDone(right)}
        />
      ) : (
        <button type="button" className="btn red" disabled={pool.length > 0} onClick={() => setChecked(true)}>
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
  const made = Object.keys(pairs).length;
  const complete = made === challenge.pairs.length;
  const right = challenge.pairs.every((pair) => pairs[pair.left] === pair.right);
  /** Both halves of a match carry the same number, so it is clear what goes with what. */
  const numberOf = (name: string) => challenge.pairs.findIndex((pair) => pair.left === name) + 1;
  const isRight = (name: string) => challenge.pairs.some((pair) => pair.left === name && pairs[name] === pair.right);
  const undo = (name: string) => {
    setPairs((current) => Object.fromEntries(Object.entries(current).filter(([key]) => key !== name)));
    setLeft(null);
  };
  const look = (name: string | undefined, picked = false) => {
    if (checked && name) return isRight(name) ? "q-opt good" : "q-opt bad";
    return name || picked ? "q-opt on" : "q-opt";
  };

  return (
    <>
      <p className="src">
        {left
          ? `Now tap the match for ${left}.`
          : `Tap a name, then tap its match.${made > 0 && !checked ? " Tap a match to undo it." : ""}`}
      </p>
      <div className="q-match">
        <div className="q-opts">
          {challenge.pairs.map((pair) => {
            const done = pairs[pair.left] !== undefined;
            return (
              <button
                key={pair.left}
                type="button"
                className={look(done ? pair.left : undefined, left === pair.left)}
                aria-pressed={left === pair.left}
                disabled={checked}
                onClick={() => (done ? undo(pair.left) : setLeft(left === pair.left ? null : pair.left))}
              >
                {done && <b>{numberOf(pair.left)}</b>}
                <span>{pair.left}</span>
              </button>
            );
          })}
        </div>
        <div className="q-opts">
          {rights.map((name) => {
            const owner = Object.keys(pairs).find((key) => pairs[key] === name);
            return (
              <button
                key={name}
                type="button"
                className={look(owner)}
                disabled={checked || (!owner && !left)}
                onClick={() => {
                  if (owner) return undo(owner);
                  if (!left) return;
                  setPairs((current) => ({ ...current, [left]: name }));
                  setLeft(null);
                }}
              >
                {owner && <b>{numberOf(owner)}</b>}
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
          answer={{ title: "The right matches", lines: challenge.pairs.map((pair) => `${pair.left}: ${pair.right}`) }}
          onDone={() => onDone(right)}
        />
      ) : (
        <button type="button" className="btn red" disabled={!complete} onClick={() => setChecked(true)}>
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
  const [solved, setSolved] = useState<boolean | null>(null);
  const hit = challenge.acceptedAnswers.some((answer) => normAnswer(answer) === normAnswer(guess));

  return (
    <>
      <ol className="q-clues">
        {challenge.clues.slice(0, shown).map((clue) => (
          <li key={clue}>{clue}</li>
        ))}
      </ol>
      {solved !== null ? (
        <Done
          correct={solved}
          explanation={
            solved
              ? `You got it on clue ${shown} of ${challenge.clues.length}.`
              : `I'm ${challenge.acceptedAnswers[0]}.`
          }
          onDone={() => onDone(solved)}
        />
      ) : (
        <>
          <label className="q-guess">
            <span className="src">Your guess</span>
            <input value={guess} onChange={(event) => setGuess(event.target.value)} autoComplete="off" />
          </label>
          <div className="q-actions">
            <button
              type="button"
              className="btn red"
              disabled={!guess.trim()}
              onClick={() => {
                if (hit) setSolved(true);
                else setNote("Not yet. Take another clue, or try a different name.");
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
              <button type="button" className="btn" onClick={() => setSolved(false)}>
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
          const bad = checked && on && !challenge.correctAnswers.includes(option);
          return (
            <button
              key={option}
              type="button"
              className={`q-opt${on ? " on" : ""}${good ? " good" : ""}${bad ? " bad" : ""}`}
              aria-pressed={on}
              disabled={checked}
              onClick={() =>
                setPicked((current) =>
                  current.includes(option) ? current.filter((name) => name !== option) : [...current, option],
                )
              }
            >
              <span>{option}</span>
            </button>
          );
        })}
      </div>
      {checked ? (
        <Done correct={right} explanation={challenge.explanation} onDone={() => onDone(right)} />
      ) : (
        <button type="button" className="btn red" disabled={picked.length === 0} onClick={() => setChecked(true)}>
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
    <Done correct={right} explanation={challenge.explanation} onDone={() => onDone(right)} />
  );
}

function Done({
  correct,
  explanation,
  answer,
  onDone,
}: {
  correct: boolean;
  explanation: string;
  /** The right answer, shown after a wrong one. */
  answer?: { title: string; lines: string[]; ordered?: boolean };
  onDone: () => void;
}) {
  const List = answer?.ordered ? "ol" : "ul";
  return (
    <>
      <p className="q-mark">{correct ? "That's right." : "Not quite."}</p>
      {!correct && answer && (
        <div className="q-answer">
          <b>{answer.title}</b>
          <List>
            {answer.lines.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </List>
        </div>
      )}
      {explanation && <p>{explanation}</p>}
      <button type="button" className="btn red" onClick={onDone}>
        Next
      </button>
    </>
  );
}

function ChallengeScore({
  challenges,
  results,
  onRetake,
}: {
  challenges: Challenge[];
  results: RoundResult[];
  onRetake: () => void;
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
        <h2 className="q-ask">{rank.title}</h2>
        <p className="q-num">
          <b>{correct}</b>
          <span>of {challenges.length}</span>
        </p>
        <p>{rank.line}</p>
        <div className="q-actions">
          <button type="button" className="btn red" onClick={onRetake}>
            Play again
          </button>
        </div>
      </article>
    </div>
  );
}
