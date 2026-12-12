/** Pure quiz scoring. No question data, so client components can import this without the bank. */

export function hashString(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Stable shuffle. The same seed always returns the same order. */
export function shuffle<T>(items: readonly T[], seed: string): T[] {
  const out = items.slice();
  const rand = mulberry32(hashString(seed));
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    const swap = out[i];
    out[i] = out[j];
    out[j] = swap;
  }
  return out;
}

export function rankFor(correct: number, total: number): { title: string; line: string } {
  const ratio = total === 0 ? 0 : correct / total;
  if (ratio >= 0.9) return { title: "Doomsday ready", line: "You know the story this movie is pulling from." };
  if (ratio >= 0.7) return { title: "Avengers level", line: "Strong recall. The list below is the short rewatch." };
  if (ratio >= 0.45) return { title: "On the road", line: "You have the highlights. A few titles would fill the gaps." };
  return { title: "Start with the guide", line: "The watch list is the short path into the movie." };
}

export function normAnswer(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

export function isComicsQuestion(q: { spoilerPolicy: string; continuity: string }): boolean {
  return q.spoilerPolicy === "released-comics" || q.continuity === "Comics";
}

/** Recent 2026 stories. The explanation stays behind a tap. */
export function blurExplanation(q: { pack: string }): boolean {
  return q.pack === "marvel-2026";
}
