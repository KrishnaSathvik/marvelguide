"use client";

import { updatePrefs, useSpoilerPrefs } from "./spoiler-store";

/** Homepage question. The choice is what opens or hides the movie. */
export function WatchedPrompt() {
  const prefs = useSpoilerPrefs();
  if (prefs.chosen && !prefs.doomsday) {
    return (
      <p className="watched-set">
        <button type="button" className="btn" onClick={() => updatePrefs({ doomsday: true })}>
          Hide the movie again
        </button>
      </p>
    );
  }
  return (
    <div className="watched">
      <b>Have you watched Doomsday?</b>
      <div className="choices">
        <button type="button" className="btn" onClick={() => updatePrefs({ doomsday: true })}>
          Not yet. Keep it spoiler-free
        </button>
        <button type="button" className="btn red" onClick={() => updatePrefs({ doomsday: false })}>
          Yes. Show me the movie
        </button>
      </div>
    </div>
  );
}
