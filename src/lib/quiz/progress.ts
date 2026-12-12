/** Scores and picks saved on this device. Call only from the browser, after mount. */

const WRONG = "mg-quiz-wrong";
const BEST = "mg-quiz-best";
const PRED = "mg-quiz-predictions";
const DAILY = "mg-quiz-daily";

export type BestScore = { correct: number; total: number };
export type DailyScore = BestScore & { day: string };

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function readWrong(): string[] {
  const ids = readJson<unknown>(WRONG, []);
  return Array.isArray(ids) ? ids.filter((id): id is string => typeof id === "string") : [];
}

export function applyAnswers(pairs: { id: string; correct: boolean }[]) {
  const wrong = new Set(readWrong());
  for (const pair of pairs) {
    if (pair.correct) wrong.delete(pair.id);
    else wrong.add(pair.id);
  }
  localStorage.setItem(WRONG, JSON.stringify([...wrong]));
}

export function readBest(id: string): BestScore | null {
  const all = readJson<Record<string, BestScore>>(BEST, {});
  const row = all[id];
  if (!row || typeof row.correct !== "number" || typeof row.total !== "number") return null;
  return row;
}

export function writeBest(id: string, correct: number, total: number) {
  const all = readJson<Record<string, BestScore>>(BEST, {});
  const prev = all[id];
  if (!prev || correct > prev.correct || prev.total !== total) all[id] = { correct, total };
  localStorage.setItem(BEST, JSON.stringify(all));
}

export function readPredictions(): Record<string, string> {
  const all = readJson<Record<string, unknown>>(PRED, {});
  const out: Record<string, string> = {};
  for (const [id, value] of Object.entries(all)) {
    if (value === "Yes" || value === "No") out[id] = value;
  }
  return out;
}

export function writePrediction(id: string, value: "Yes" | "No") {
  const all = readPredictions();
  all[id] = value;
  localStorage.setItem(PRED, JSON.stringify(all));
}

export function readDaily(): DailyScore | null {
  const row = readJson<Partial<DailyScore>>(DAILY, {});
  if (typeof row.day !== "string" || typeof row.correct !== "number" || typeof row.total !== "number") return null;
  return { day: row.day, correct: row.correct, total: row.total };
}

export function writeDaily(day: string, correct: number, total: number) {
  const row: DailyScore = { day, correct, total };
  localStorage.setItem(DAILY, JSON.stringify(row));
}

/** One wrong or right answer, saved the moment it is checked (not only when the score screen is reached). */
export function recordAnswer(id: string, correct: boolean) {
  applyAnswers([{ id, correct }]);
}

const RUN = "mg-quiz-run:";

/** An unfinished run, kept for this tab so a refresh does not send the player back to question 1. */
export type SavedRun = {
  sig: string;
  index: number;
  phase: "main" | "bonus" | "done";
  choices: Record<string, string>;
  bonusChoices: Record<string, string>;
  picked: string | null;
  locked: boolean;
  recorded: boolean;
};

export function readRun(quizId: string, sig: string): SavedRun | null {
  try {
    const raw = sessionStorage.getItem(RUN + quizId);
    if (!raw) return null;
    const run = JSON.parse(raw) as SavedRun;
    return run && run.sig === sig && typeof run.index === "number" ? run : null;
  } catch {
    return null;
  }
}

export function writeRun(quizId: string, run: SavedRun) {
  try {
    sessionStorage.setItem(RUN + quizId, JSON.stringify(run));
  } catch {
    /* private mode or full storage: the run simply won't survive a refresh */
  }
}

export function clearRun(quizId: string) {
  try {
    sessionStorage.removeItem(RUN + quizId);
  } catch {
    /* ignore */
  }
}
