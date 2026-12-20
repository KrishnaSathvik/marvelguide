/**
 * Two visitor settings: hide Doomsday spoilers, hide comic-book spoilers.
 * Stored in localStorage by the client. This module stays free of React and the DOM
 * so search masking and the chat route can share it.
 */

export type SpoilerKind = "doomsday" | "comics";

export type SpoilerPrefs = {
  /** True while Avengers: Doomsday plot details stay hidden. */
  doomsday: boolean;
  /** True while Secret Wars comic plots stay hidden. */
  comics: boolean;
  /** True after the visitor uses a switch. Until then the homepage still asks. */
  chosen: boolean;
};

export const SPOILER_KEY = "mg-spoilers-v1";

export const DEFAULT_PREFS: SpoilerPrefs = { doomsday: false, comics: true, chosen: false };

export function parsePrefs(raw: string | null): SpoilerPrefs {
  if (!raw) return { ...DEFAULT_PREFS };
  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null) return { ...DEFAULT_PREFS };
    const p = parsed as Partial<SpoilerPrefs>;
    return {
      doomsday: p.doomsday !== false,
      comics: p.comics !== false,
      chosen: p.chosen === true,
    };
  } catch {
    return { ...DEFAULT_PREFS };
  }
}

export function readPrefs(): SpoilerPrefs {
  if (typeof window === "undefined") return { ...DEFAULT_PREFS };
  try {
    return parsePrefs(localStorage.getItem(SPOILER_KEY));
  } catch {
    return { ...DEFAULT_PREFS };
  }
}

/** True when this kind of spoiler should stay covered. Doomsday is open: the movie is out. */
export function hides(prefs: SpoilerPrefs, kind: SpoilerKind): boolean {
  switch (kind) {
    case "doomsday":
      return false;
    case "comics":
      return prefs.comics;
    default: {
      const never: never = kind;
      return never;
    }
  }
}

type Maskable = { title: string; text: string; spoiler?: SpoilerKind; safeTitle?: string };

/** Search snippets must not repeat a plot point the visitor has asked to hide. */
export function maskSearchItem<T extends Maskable>(item: T, prefs: SpoilerPrefs): T {
  if (!item.spoiler || !hides(prefs, item.spoiler)) return item;
  const comics = item.spoiler === "comics";
  return {
    ...item,
    title: item.safeTitle ?? (comics ? "Comic spoiler" : "Doomsday spoiler"),
    text: comics ? "Hidden while comic spoilers are off." : "Hidden while Doomsday spoilers are off.",
  };
}
