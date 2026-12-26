"use client";

import { useChat } from "@ai-sdk/react";
import type { UIMessage } from "ai";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type ComponentProps, type ReactNode } from "react";
import posthog from "posthog-js";
import ReactMarkdown from "react-markdown";
import { Icon } from "@/components/Icon";
import { friendlyError, getChat, needsVerification, saveMessages } from "./chat-store";
import { HumanCheck, humanVerified } from "./HumanCheck";

const STARTERS: { icon: string; text: string }[] = [
  { icon: "book-open", text: "Explain Doomsday's ending" },
  { icon: "monitor-play", text: "What should I watch before Secret Wars?" },
  { icon: "orbit", text: "What is Battleworld?" },
  { icon: "users", text: "Where are the Avengers now?" },
];
const MAX_CHARS = 800;

/** The Watcher's avatar: the mascot in a comic badge. */
export function GuideAvatar() {
  return (
    <span className="cb-avatar" aria-hidden="true">
      <Image src="/brand/watcher.png" alt="" width={256} height={256} sizes="34px" />
    </span>
  );
}

/** "https://marvelguide.app/news" (or this deployment's own host) → "/news"; anything else unchanged. */
function sitePath(href: string): string {
  if (href.startsWith("/")) return href;
  try {
    const u = new URL(href);
    const own = u.hostname === "marvelguide.app" || u.hostname === "www.marvelguide.app" || u.hostname === window.location.hostname;
    return own ? u.pathname + u.search + u.hash : href;
  } catch {
    return href;
  }
}

/** The floating panel covers the whole page on phones (see .cb-panel-wrap in globals.css). */
const panelCoversPage = () => window.matchMedia("(max-width: 640px)").matches;

/**
 * Links in answers: site pages stay in the app, everything else opens in a new tab.
 * In the floating panel on a phone, following a site link closes the panel so the page is visible;
 * the conversation is kept, and the Watcher button reopens it.
 */
function makeMdLink(onClose?: () => void) {
  return function MdLink({ href = "", children }: ComponentProps<"a">) {
    const path = sitePath(href);
    if (path.startsWith("/"))
      return (
        <Link href={path} onClick={() => onClose && panelCoversPage() && onClose()}>
          {children}
        </Link>
      );
    return (
      <a href={href} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  };
}

const textOf = (m: UIMessage) =>
  m.parts
    .filter((p): p is { type: "text"; text: string } => p.type === "text")
    .map((p) => p.text)
    .join("\n\n");

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className="cb-act"
      onClick={() => {
        navigator.clipboard?.writeText(text).then(() => {
          setCopied(true);
          setTimeout(() => setCopied(false), 1500);
        });
      }}
      aria-label={copied ? "Copied" : "Copy answer"}
      title={copied ? "Copied" : "Copy"}
    >
      <Icon name={copied ? "check" : "copy"} />
    </button>
  );
}

function Row({ role, children }: { role: "user" | "assistant"; children: ReactNode }) {
  return (
    <div className={`cb-row ${role}`}>
      {role === "assistant" && <GuideAvatar />}
      <div className="cb-content">{children}</div>
    </div>
  );
}

/** Live status while the guide works: typing dots, or what it's looking up. */
function Working({ m }: { m?: UIMessage }) {
  const tool = m?.parts.findLast((p) => p.type.startsWith("tool-")) as { type: string; state?: string } | undefined;
  const looking = tool && tool.state !== "output-available" && tool.state !== "output-error";
  return (
    <Row role="assistant">
      {looking ? (
        <span className="cb-status">
          <span className="cb-spin" />
          {tool.type === "tool-search_web" ? "Checking the news…" : "Looking through the guide…"}
        </span>
      ) : (
        <span className="cb-typing" aria-label="The Watcher is typing">
          <i />
          <i />
          <i />
        </span>
      )}
    </Row>
  );
}

function Empty({ onPick }: { onPick: (t: string) => void }) {
  return (
    <div className="cb-empty">
      <p>Questions about Marvel? Let&apos;s talk.</p>
      <div className="cb-starters">
        {STARTERS.map((s) => (
          <button key={s.text} type="button" onClick={() => onPick(s.text)}>
            <Icon name={s.icon} />
            <span>{s.text}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

/**
 * The chat app, shared by the floating panel (variant "panel") and /ask (variant "page").
 * Client-only: render after mount (history lives in sessionStorage).
 */
export function ChatBox({
  variant,
  autoFocus = false,
  onClose,
  seed = "",
}: {
  variant: "panel" | "page";
  autoFocus?: boolean;
  onClose?: () => void;
  /** Prefills the composer. Never sent on its own. */
  seed?: string;
}) {
  const { messages, sendMessage, status, error, stop, setMessages, clearError, regenerate } = useChat({
    chat: getChat(),
  });
  const [input, setInput] = useState("");
  const [human, setHuman] = useState(humanVerified);
  const mdComponents = useMemo(() => ({ a: makeMdLink(onClose) }), [onClose]);
  const router = useRouter();
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const stick = useRef(true);
  const busy = status === "submitted" || status === "streaming";

  useEffect(() => saveMessages(messages), [messages]);

  // Follow new text while the reader is at the bottom, but stop once their question reaches the top,
  // so a long answer is read from its first line. Never scrolls back up.
  useLayoutEffect(() => {
    const el = listRef.current;
    if (!el || !stick.current) return;
    const bottom = el.scrollHeight - el.clientHeight;
    const asked = [...el.querySelectorAll(".cb-row.user")].pop();
    const top = asked ? asked.getBoundingClientRect().top - el.getBoundingClientRect().top + el.scrollTop - 14 : bottom;
    const target = Math.min(bottom, top);
    if (el.scrollTop < target) el.scrollTop = target;
  }, [messages, status]);

  useEffect(() => {
    if (autoFocus) inputRef.current?.focus();
  }, [autoFocus]);

  useEffect(() => {
    if (seed) setInput(seed.slice(0, MAX_CHARS));
  }, [seed]);

  // Grow the input with its content (1-6 lines).
  useLayoutEffect(() => {
    const ta = inputRef.current;
    if (!ta) return;
    ta.style.height = "auto";
    ta.style.height = `${Math.min(ta.scrollHeight, 6 * 24 + 20)}px`;
  }, [input]);

  const send = (text: string) => {
    const t = text.trim();
    if (!t || busy) return;
    clearError();
    stick.current = true;
    sendMessage({ text: t.slice(0, MAX_CHARS) });
    // Usage only: never the question text.
    if (posthog.__loaded) posthog.capture("watcher_question_asked", { variant, turn: Math.floor(messages.length / 2) + 1 });
    setInput("");
  };

  // Show the check when this tab hasn't passed it, or the server says the 12h cookie is missing/expired.
  const expired = needsVerification(error);
  const showCheck = !human || expired;
  const errText = expired ? null : friendlyError(error);
  const last = messages[messages.length - 1];
  const working = busy && (last?.role === "user" || !textOf(last));

  return (
    <div className={`cb cb-${variant}`}>
      <header className="cb-head">
        <GuideAvatar />
        <div className="cb-who">
          <b>The Watcher</b>
        </div>
        {messages.length > 0 && (
          <button
            type="button"
            className="cb-act"
            onClick={() => {
              stop();
              clearError();
              setMessages([]);
              inputRef.current?.focus();
            }}
            aria-label="New chat"
            title="New chat"
          >
            <Icon name="square-pen" />
          </button>
        )}
        {variant === "panel" && (
          <Link href="/ask" className="cb-act" aria-label="Open full page" title="Full page" onClick={onClose}>
            <Icon name="maximize-2" />
          </Link>
        )}
        <button
          type="button"
          className="cb-act cb-x"
          onClick={() => {
            if (variant === "panel") {
              onClose?.();
              return;
            }
            if (window.history.length > 1) router.back();
            else router.push("/");
          }}
          aria-label="Close"
          title="Close"
        >
          <Icon name="x" />
        </button>
      </header>

      <div
        className="cb-list"
        ref={listRef}
        aria-live="polite"
        onScroll={(e) => {
          const el = e.currentTarget;
          stick.current = el.scrollHeight - el.scrollTop - el.clientHeight < 80;
        }}
      >
        <div className="cb-inner">
          {messages.length === 0 && <Empty onPick={send} />}
          {messages.map((m, i) => {
            const text = textOf(m);
            if (m.role === "user")
              return (
                <Row key={m.id} role="user">
                  <p className="cb-bubble">{text}</p>
                </Row>
              );
            if (!text) return null;
            const streaming = busy && i === messages.length - 1;
            return (
              <Row key={m.id} role="assistant">
                <div className="cb-answer">
                  <ReactMarkdown components={mdComponents}>{text}</ReactMarkdown>
                </div>
                {!streaming && (
                  <div className="cb-tools">
                    <CopyButton text={text} />
                  </div>
                )}
              </Row>
            );
          })}
          {working && <Working m={last?.role === "assistant" ? last : undefined} />}
          {errText && (
            <Row role="assistant">
              <div className="cb-error" role="alert">
                <span>{errText}</span>
                {!busy && last?.role === "user" && (
                  <button
                    type="button"
                    onClick={() => {
                      clearError();
                      regenerate();
                    }}
                  >
                    <Icon name="rotate-ccw" /> Try again
                  </button>
                )}
              </div>
            </Row>
          )}
        </div>
      </div>

      <div className="cb-dock">
        {showCheck ? (
          <HumanCheck
            onVerified={() => {
              clearError();
              setHuman(true);
              // A question asked before the check is still waiting for its answer.
              if (last?.role === "user") regenerate();
            }}
          />
        ) : (
          <form
            className="cb-compose"
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
          >
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                  e.preventDefault();
                  send(input);
                }
              }}
              placeholder="Ask about Marvel"
              aria-label="Your question"
              maxLength={MAX_CHARS}
              rows={1}
            />
            {busy ? (
              <button type="button" className="cb-send stop" onClick={() => stop()} aria-label="Stop answering">
                <Icon name="square" />
              </button>
            ) : (
              <button type="submit" className="cb-send" disabled={!input.trim()} aria-label="Send">
                <Icon name="send" />
              </button>
            )}
          </form>
        )}
        <p className="cb-note">Unofficial fan guide · rumors labelled</p>
      </div>
    </div>
  );
}
