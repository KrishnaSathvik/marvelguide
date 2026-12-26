"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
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

  // Keyboard: focus goes into the chat when it opens and back to the button when it closes.
  const panel = useRef<HTMLDivElement>(null);
  const fab = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);
  useEffect(() => {
    if (open && !panel.current?.contains(document.activeElement)) panel.current?.focus();
    if (!open && wasOpen.current) fab.current?.focus({ preventScroll: true });
    wasOpen.current = open;
  }, [open]);

  // Where the button sits over the page (phones and small windows), it steps aside while you scroll down to read
  // and comes back when you scroll up. It also stays away from the Back and Next links.
  const [tuck, setTuck] = useState(false);
  useEffect(() => {
    if (open) return;
    const overlaps = matchMedia("(max-width: 1340px)");
    let lastY = scrollY;
    let away = false;
    let frame = 0;
    const check = () => {
      frame = 0;
      if (!overlaps.matches) return setTuck(false);
      const y = scrollY;
      if (y < 80) away = false;
      else if (Math.abs(y - lastY) > 6) away = y > lastY;
      if (Math.abs(y - lastY) > 6) lastY = y;
      const box = document.querySelector(".pager")?.getBoundingClientRect();
      // The button covers roughly the bottom 80px of the screen.
      setTuck(away || (box ? box.top < innerHeight - 8 && box.bottom > innerHeight - 80 : false));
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
    <div className="cb-panel-wrap" role="dialog" aria-label="Ask the Watcher" ref={panel} tabIndex={-1}>
      <ChatBox variant="panel" autoFocus onClose={close} seed={seed} />
    </div>
  ) : (
    <button ref={fab} type="button" className={tuck ? "chat-fab tuck" : "chat-fab"} onClick={() => { setSeed(""); setOpen(true); }} aria-label="Ask the Watcher">
      <Image src="/brand/watcher.png" alt="" width={256} height={256} sizes="44px" />
      <span className="chat-fab-label">Ask the Watcher</span>
    </button>
  );
}
