"use client";

/** Opens the Watcher chat. Any page can use it; the chat itself lives in the layout. */
export function AskButton({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new CustomEvent("mg-open-chat"))}>
      {children}
    </button>
  );
}
