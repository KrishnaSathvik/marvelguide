"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { ChatBox } from "./ChatBox";

const noop = () => () => {};
/** True only in the browser after hydration (the chat keeps its history in sessionStorage). */
export const useIsClient = () =>
  useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );

/** Floating "Ask" button + chat panel on every page except /ask (AGENTS.md §7). */
export function ChatLauncher() {
  const pathname = usePathname();
  const isClient = useIsClient();
  const [open, setOpen] = useState(false);
  const [seed, setSeed] = useState("");
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    const onOpen = (event: Event) => {
      const detail = event instanceof CustomEvent && typeof event.detail === "string" ? event.detail : "";
      setSeed(detail);
      setOpen(true);
    };
    addEventListener("mg-open-chat", onOpen);
    return () => removeEventListener("mg-open-chat", onOpen);
  }, []);

  // On phones the button sits over the bottom-right corner, where the pager's Next link lands.
  const [tuck, setTuck] = useState(false);
  useEffect(() => {
    if (open) return;
    const phone = matchMedia("(max-width: 640px)");
    let frame = 0;
    const check = () => {
      frame = 0;
      const pager = phone.matches ? document.querySelector(".pager") : null;
      if (!pager) return setTuck(false);
      const box = pager.getBoundingClientRect();
      // The button covers roughly the bottom 80px of the screen.
      setTuck(box.top < innerHeight - 8 && box.bottom > innerHeight - 80);
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    queue();
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", queue);
      removeEventListener("resize", queue);
    };
  }, [pathname, open]);

  if (!isClient || pathname === "/ask") return null;

  return open ? (
    <div className="cb-panel-wrap" role="dialog" aria-label="Ask the Watcher">
      <ChatBox variant="panel" autoFocus onClose={close} seed={seed} />
    </div>
  ) : (
    <button type="button" className={tuck ? "chat-fab tuck" : "chat-fab"} onClick={() => { setSeed(""); setOpen(true); }} aria-label="Ask the Watcher">
      <Image src="/brand/watcher.png" alt="" width={256} height={256} sizes="44px" />
      <span className="chat-fab-label">Ask the Watcher</span>
    </button>
  );
}
