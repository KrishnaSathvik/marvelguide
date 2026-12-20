"use client";

import { useSyncExternalStore } from "react";
import { parsePrefs, readPrefs, SPOILER_KEY, type SpoilerKind, type SpoilerPrefs } from "@/lib/spoiler-prefs";

const EVENT = "mg-spoilers";

function subscribe(onStoreChange: () => void) {
  window.addEventListener(EVENT, onStoreChange);
  window.addEventListener("storage", onStoreChange);
  return () => {
    window.removeEventListener(EVENT, onStoreChange);
    window.removeEventListener("storage", onStoreChange);
  };
}

/** useSyncExternalStore loops if these return a new object every call. */
const SERVER_PREFS: SpoilerPrefs = { doomsday: true, comics: true, chosen: false };
let clientRaw: string | null | undefined;
let clientPrefs: SpoilerPrefs = SERVER_PREFS;

function readClientPrefs(): SpoilerPrefs {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(SPOILER_KEY);
  } catch {
    raw = null;
  }
  if (raw === clientRaw) return clientPrefs;
  clientRaw = raw;
  clientPrefs = parsePrefs(raw);
  return clientPrefs;
}

export function useSpoilerPrefs(): SpoilerPrefs {
  return useSyncExternalStore(subscribe, readClientPrefs, () => SERVER_PREFS);
}

export function updatePrefs(patch: Partial<Omit<SpoilerPrefs, "chosen">>) {
  const next: SpoilerPrefs = { ...readPrefs(), ...patch, chosen: true };
  localStorage.setItem(SPOILER_KEY, JSON.stringify(next));
  window.dispatchEvent(new Event(EVENT));
}

export function revealKind(kind: SpoilerKind) {
  updatePrefs(kind === "doomsday" ? { doomsday: false } : { comics: false });
}
