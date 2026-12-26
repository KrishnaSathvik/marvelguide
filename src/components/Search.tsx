"use client";

import { usePathname, useRouter } from "next/navigation";
import { Fragment, useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import type { SearchItem } from "@/lib/search-index";
import { maskSearchItem } from "@/lib/spoiler-prefs";
import { requestReveal } from "@/lib/search-events";
import { useSpoilerPrefs } from "./spoiler-store";
import { Icon } from "./Icon";

type Indexed = SearchItem & { _t: string; _x: string };
type IndexModule = typeof import("@/lib/search-index");

const TRY = ["Who dies", "Doctor Doom", "Loki", "Secret Wars", "Incursion", "Earth-828"];
const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[\u2019']/g, "'");

/** Too common to insist on, so "who is loki" still finds Loki. */
const SMALL = new Set("a an the and or of to in on is are was who what when where why how did do does".split(" "));
/** People type "die", "dies" and "died" for the same thing. */
const SAME: Record<string, string[]> = { dies: ["die", "dies", "died", "dead"], die: ["die", "dies", "died", "dead"], died: ["die", "dies", "died", "dead"], dead: ["die", "dies", "died", "dead"] };
const startsWord = (text: string, w: string) =>
  (SAME[w] ?? [w]).some((v) => {
    const at = ` ${text}`.search(new RegExp(`[^a-z0-9]${v.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}${SAME[w] ? "(?![a-z])" : ""}`));
    return at !== -1;
  });

/** Wrap matched words in <mark> (legacy `hl`), without building HTML strings. */
function highlight(s: string, words: string[]): ReactNode {
  const ws = words.filter((w) => w.length >= 2);
  if (!ws.length) return s;
  const re = new RegExp(`(${ws.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "ig");
  return s.split(re).map((part, i) => (i % 2 ? <mark key={i}>{part}</mark> : <Fragment key={i}>{part}</Fragment>));
}

/**
 * Wait for the target to be rendered and visible, asking the page to reveal it if a filter hides it.
 * With Cache Components, recently visited pages stay in the DOM (hidden), so the same id can exist
 * more than once: only an element that actually has a layout box counts.
 */
const visibleById = (id: string) =>
  [...document.querySelectorAll<HTMLElement>(`[id="${CSS.escape(id)}"]`)].find((el) => el.getClientRects().length > 0) ??
  null;

async function reveal(id: string): Promise<{ el: HTMLElement | null; revealed: boolean }> {
  const visible = () =>
    [...document.querySelectorAll<HTMLElement>(`[id="${CSS.escape(id)}"]`)].find((el) => el.getClientRects().length > 0) ??
    null;
  const deadline = Date.now() + 3000;
  let asked = false;
  while (Date.now() < deadline) {
    const el = visible();
    if (el) return { el, revealed: asked };
    // Give a freshly navigated page a moment before assuming a filter hides the target.
    if (!asked && Date.now() > deadline - 2700) {
      requestReveal(id);
      asked = true;
    }
    await new Promise((r) => setTimeout(r, 50));
  }
  return { el: null, revealed: asked };
}

/** Global search: opened by the header button, the hero box, "/" or Cmd/Ctrl+K. */
export function Search() {
  const router = useRouter();
  const pathname = usePathname();
  const spoilers = useSpoilerPrefs();
  const [open, setOpen] = useState(false);
  const [mod, setMod] = useState<IndexModule | null>(null);
  const [q, setQ] = useState("");
  const [group, setGroup] = useState("All");
  const [sel, setSel] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const resRef = useRef<HTMLDivElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  const show = useCallback(() => {
    returnFocus.current = document.activeElement as HTMLElement | null;
    setQ("");
    setSel(0);
    setOpen(true);
    import("@/lib/search-index").then(setMod);
  }, []);
  const close = useCallback(() => {
    setOpen(false);
    returnFocus.current?.focus?.();
  }, []);

  useEffect(() => {
    const onOpen = () => show();
    const onKey = (e: KeyboardEvent) => {
      const typing = /input|textarea|select/i.test((document.activeElement as HTMLElement | null)?.tagName ?? "");
      if (e.key === "Escape" && open) {
        close();
        return;
      }
      if (!typing && (e.key === "/" || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k"))) {
        e.preventDefault();
        show();
      }
    };
    window.addEventListener("search:open", onOpen);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("search:open", onOpen);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, show, close]);

  useEffect(() => {
    if (open) setTimeout(() => input.current?.focus(), 20);
  }, [open]);

  const index = useMemo<Indexed[]>(
    () => (mod ? mod.SEARCH_INDEX.map((it) => ({ ...it, _t: norm(it.title), _x: norm(it.text) })) : []),
    [mod],
  );

  const words = norm(q.trim()).split(/\s+/).filter(Boolean);
  const { list, total } = useMemo(() => {
    if (!mod) return { list: [] as Indexed[], total: 0 };
    const g = mod.SEARCH_GROUPS[group];
    const typed = index.filter((it) => !g || g.includes(it.type));
    let all: Indexed[];
    if (!words.length) all = typed;
    else {
      const whole = norm(q.trim());
      all = typed
        .map((it): [number, Indexed] | null => {
          let sc = 0;
          for (const w of words) {
            // Match from the start of a word, so "dies" doesn't find "Diesel" and "who" doesn't find everything.
            const inT = startsWord(it._t, w),
              inX = startsWord(it._x, w);
            if (!inT && !inX) {
              if (SMALL.has(w)) continue;
              return null;
            }
            sc += inT ? (it._t.startsWith(w) ? 12 : 8) : SMALL.has(w) ? 0 : 2;
          }
          if (!sc) return null;
          if (it._t === whole) sc += 30;
          return [sc, it];
        })
        .filter((x): x is [number, Indexed] => x !== null)
        .sort((a, b) => b[0] - a[0])
        .map((x) => x[1]);
    }
    // Spoiler results share one safe title, so show each page once instead of the same line over and over.
    const seen = new Set<string>();
    const shown = all.filter((it) => {
      if (it.spoiler !== "doomsday") return true;
      const key = `${it.safeTitle ?? it.title}|${it.path}`;
      return seen.has(key) ? false : Boolean(seen.add(key));
    });
    return { list: shown.slice(0, 30), total: shown.length };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mod, index, group, q]);

  const go = async (it: SearchItem) => {
    close();
    if (it.path !== pathname) router.push(it.path);
    if (!it.target) {
      scrollTo({ top: 0 });
      return;
    }
    // Wait for the destination page to render (or the current one to reveal the target).
    if (it.path !== pathname) await new Promise((r) => setTimeout(r, 60));
    const r = await reveal(it.target);
    let el = r.el;
    if (!el) return;
    // A filter/list just changed: let it finish re-rendering (and staggered entrances) before flashing.
    if (r.revealed) {
      await new Promise((res) => setTimeout(res, 550));
      el = visibleById(it.target) ?? el;
    }
    history.replaceState(history.state, "", `${it.path}#${it.target}`);
    el.setAttribute("data-in", "");
    // "start" (not center): some cards are taller than the screen. scroll-padding-top clears the header.
    el.scrollIntoView({ behavior: "instant", block: "start" });
    // Flash via the Web Animations API: React may rewrite the element's class list (e.g. staggered
    // entrances), which would cancel a class-based animation. Same keyframes as legacy `.flash`.
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.animate(
        [
          { outline: "5px solid #ffd23f", outlineOffset: "4px", boxShadow: "0 0 0 12px rgba(255,210,63,.45)" },
          { outline: "5px solid #ffd23f", outlineOffset: "4px", boxShadow: "0 0 0 12px rgba(255,210,63,.45)", offset: 0.3 },
          { outline: "5px solid transparent", outlineOffset: "12px" },
        ],
        { duration: 2200, easing: "ease" },
      );
    }
  };

  const onInputKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!list.length) return;
      const next = (sel + (e.key === "ArrowDown" ? 1 : -1) + list.length) % list.length;
      setSel(next);
      resRef.current?.querySelectorAll(".ri")[next]?.scrollIntoView({ block: "nearest" });
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (list[sel]) go(list[sel]);
    }
  };

  if (!open) return null;
  const groups = mod ? Object.keys(mod.SEARCH_GROUPS) : ["All"];
  const label = mod ? mod.typeLabel : (t: string) => t;

  return (
    <div className="search open" role="dialog" aria-modal="true" aria-label="Search">
      <div className="bg" onClick={close} />
      <div className="pnl">
        <div className="in">
          <Icon name="search" />
          <input
            ref={input}
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setSel(0);
            }}
            onKeyDown={onInputKey}
            placeholder="Search Marvel"
            autoComplete="off"
            spellCheck={false}
            aria-label="Search the site"
            role="combobox"
            aria-expanded={list.length > 0}
            aria-controls="search-results"
            aria-activedescendant={list[sel] ? `sr-${sel}` : undefined}
          />
          <button type="button" className="sclose" onClick={close}>
            Close
          </button>
        </div>
        <div className="chips">
          {groups.map((g) => (
            <button
              key={g}
              type="button"
              className={g === group ? "on" : undefined}
              aria-pressed={g === group}
              onClick={() => {
                setGroup(g);
                setSel(0);
                input.current?.focus();
              }}
            >
              {g}
            </button>
          ))}
        </div>
        <div className="res" id="search-results" role="listbox" ref={resRef}>
          {!mod ? (
            <div className="none">Loading…</div>
          ) : !words.length && group === "All" ? (
            <div className="sempty">
              <p>Try a hero, a movie or a question.</p>
              <div className="try">
                {TRY.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => {
                      setQ(t);
                      setSel(0);
                      input.current?.focus();
                    }}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          ) : !list.length ? (
            <div className="none">
              Nothing found for “{q.trim()}”.
              <br />
              Try a name or a simpler word.
            </div>
          ) : (
            <>
              {list.map((it, i) => {
                const masked = maskSearchItem(it, spoilers);
                // Doomsday results never give the plot away in the list. The page behind them does.
                const shown = it.spoiler === "doomsday" ? { ...masked, title: it.safeTitle ?? it.title, text: "Doomsday spoilers" } : masked;
                return (
                  <div
                    key={`${it.path}#${it.target ?? ""}:${it.title}`}
                    id={`sr-${i}`}
                    className={i === sel ? "ri on" : "ri"}
                    role="option"
                    aria-selected={i === sel}
                    onMouseMove={() => setSel(i)}
                    onClick={() => go(it)}
                  >
                    <span className="ti">
                      <Icon name={it.icon || "search"} />
                    </span>
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <b>{highlight(shown.title, words)}</b>
                      {shown.text && <small>{highlight(shown.text, words)}</small>}
                    </div>
                    <span className="ty">{label(it.type)}</span>
                  </div>
                );
              })}
              {total > list.length && (
                <div className="more">
                  Showing the first {list.length}. Type more to narrow it down.
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
