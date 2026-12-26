"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import { hides, type SpoilerKind } from "@/lib/spoiler-prefs";
import { revealKind, useSpoilerPrefs } from "./spoiler-store";

/**
 * Text behind a "Show spoiler" button. It stays in the page for search engines.
 * Pass `kind` to follow the visitor's saved choice for that kind of spoiler.
 */
export function Spoiler({
  children,
  style,
  kind,
  label = "Show spoiler",
}: {
  children: ReactNode;
  style?: CSSProperties;
  kind?: SpoilerKind;
  label?: string;
}) {
  const prefs = useSpoilerPrefs();
  const [open, setOpen] = useState(false);
  const revealed = open || (kind ? !hides(prefs, kind) : false);
  if (revealed) return <div style={style}>{children}</div>;
  return (
    <div style={{ position: "relative", ...style }}>
      <button type="button" className="spoil-btn" onClick={() => setOpen(true)}>
        {label}
      </button>
      <div className="spoil-off" aria-hidden="true" inert>
        {children}
      </div>
    </div>
  );
}

/** One button for a whole section. */
export function SpoilerGate({
  kind,
  children,
  prompt = "This part tells the whole story of the Secret Wars comics, including how they end.",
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
      <div className="spoil-gate-blur" aria-hidden="true" inert>
        {children}
      </div>
    </div>
  );
}
