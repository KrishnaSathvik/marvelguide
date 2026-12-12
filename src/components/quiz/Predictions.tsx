"use client";

import { useEffect, useState } from "react";
import type { Prediction } from "@/lib/quiz/bank";
import { readPredictions, writePrediction } from "@/lib/quiz/progress";
import { SITE } from "@/lib/seo";

export function Predictions({ polls }: { polls: Prediction[] }) {
  const [picks, setPicks] = useState<Record<string, string>>({});
  const [ready, setReady] = useState(false);
  const [note, setNote] = useState("");

  useEffect(() => {
    setPicks(readPredictions());
    setReady(true);
  }, []);

  const chosen = polls.filter((poll) => picks[poll.id] === "Yes" || picks[poll.id] === "No").length;

  async function copyCard() {
    const lines = polls.map((poll) => `${poll.question} ${picks[poll.id] ?? "—"}`);
    const text = ["Marvel Guide · Doomsday predictions", ...lines, `${SITE.url}/doomsday/predictions`].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setNote("Copied. Bring it back after you see the movie.");
    } catch {
      setNote(text);
    }
  }

  return (
    <div className="q-polls">
      <p className="src">
        {ready ? `${chosen} of ${polls.length} picked` : "Saved on this device"}
      </p>
      {polls.map((poll) => (
        <article key={poll.id} className="nc">
          <h2 className="q-ask">{poll.question}</h2>
          <div className="q-actions">
            {poll.options.map((option) => (
              <button
                key={option}
                type="button"
                className={`btn${picks[poll.id] === option ? " yellow" : ""}`}
                aria-pressed={picks[poll.id] === option}
                onClick={() => {
                  writePrediction(poll.id, option);
                  setPicks((current) => ({ ...current, [poll.id]: option }));
                }}
              >
                {option}
              </button>
            ))}
          </div>
        </article>
      ))}
      <button type="button" className="btn red" disabled={chosen === 0} onClick={copyCard}>
        Copy predictions
      </button>
      <p>Your picks stay on this device. There is no public tally.</p>
      {note && <p className="src">{note}</p>}
    </div>
  );
}
