"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import { hides, type SpoilerKind } from "@/lib/spoiler-prefs";
import { revealKind, useSpoilerPrefs } from "./spoiler-store";

/**
 * Blurred until tapped. Pass `kind` to follow the site-wide switch:
 * if that kind is allowed, the block is open. With no kind, it stays a local tap, so quiz
 * explanations and older news cards do not fling themselves open.
 */
export function Spoiler({
  children,
  style,
  kind,
}: {
  children: ReactNode;
  style?: CSSProperties;
  kind?: SpoilerKind;
}) {
  const prefs = useSpoilerPrefs();
  const [open, setOpen] = useState(false);
  const revealed = open || (kind ? !hides(prefs, kind) : false);
  return (
    <div
      className={revealed ? "spoil open" : "spoil"}
      style={style}
      role={revealed ? undefined : "button"}
      tabIndex={revealed ? undefined : 0}
      aria-label={revealed ? undefined : "Spoiler, activate to reveal"}
      onClick={() => setOpen(true)}
      onKeyDown={(e) => {
        if (!revealed && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          setOpen(true);
        }
      }}
    >
      <div className="sv" aria-hidden={!revealed}>
        {children}
      </div>
    </div>
  );
}

/** One switch for a whole section. The text stays in the page for search engines and is covered for visitors. */
export function SpoilerGate({
  kind,
  children,
  prompt = "The rest of this page gives away the Secret Wars comics.",
}: {
  kind: SpoilerKind;
  children: ReactNode;
  prompt?: string;
}) {
  const prefs = useSpoilerPrefs();
  if (!hides(prefs, kind)) return children;
  return (
    <div className="spoil-gate">
      <p>{prompt}</p>
      <button type="button" className="btn red" onClick={() => revealKind(kind)}>
        Show the comics
      </button>
      <div className="spoil-gate-blur" aria-hidden="true">
        {children}
      </div>
    </div>
  );
}
