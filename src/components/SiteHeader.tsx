"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { AFTER_MOVIE, BEFORE_MOVIE, DOOMSDAY_FLOW, MCU_GROUPS, MORE_LINKS, mcuGroupHref, TABS } from "@/lib/routes";
import { openSearch } from "@/lib/search-events";
import { Icon } from "./Icon";

const isQuiz = (pathname: string) =>
  pathname.startsWith("/quizzes") || pathname.startsWith("/doomsday/quiz") || pathname.startsWith("/doomsday/predictions");

function tabActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  if (href === "/guide/story") return pathname.startsWith("/guide") || (pathname.startsWith("/doomsday") && !isQuiz(pathname));
  if (href === "/quizzes") return isQuiz(pathname);
  if (href === "/mcu/basics/what-is-the-mcu") return pathname.startsWith("/mcu");
  return pathname === href || pathname.startsWith(href + "/");
}

/** Phone menu: every section by its full name, so nothing has to be shortened to fit a bar. */
const MENU: { title: string; href?: string; items: { href: string; label: string }[] }[] = [
  { title: "Before Doomsday", items: BEFORE_MOVIE },
  { title: "After Doomsday", items: AFTER_MOVIE },
  {
    title: "More to explore",
    items: [
      { href: "/secret-wars", label: "Secret Wars" },
      { href: "/news", label: "News" },
      { href: "/mcu/basics/what-is-the-mcu", label: "MCU Explained" },
      { href: "/quizzes", label: "Quiz" },
      ...MORE_LINKS,
    ],
  },
];

export function SiteHeader() {
  const pathname = usePathname() ?? "/";
  const moreRef = useRef<HTMLDetailsElement>(null);
  const menuRef = useRef<HTMLDetailsElement>(null);

  // Close both menus after a page change, on Escape, and on a tap outside.
  useEffect(() => {
    const menus = () => [moreRef.current, menuRef.current].filter((el): el is HTMLDetailsElement => el !== null);
    menus().forEach((el) => (el.open = false));
    const onDown = (e: PointerEvent) =>
      menus().forEach((el) => {
        if (el.open && e.target instanceof Node && !el.contains(e.target)) el.open = false;
      });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") menus().forEach((el) => (el.open = false));
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [pathname]);

  const here = (href: string) => (pathname === href ? "page" : undefined);

  return (
    <header className="topbar">
      <div className="wrap">
        <Link className="logo" href="/" aria-label="Marvel Guide home">
          <Image src="/brand/wordmark.png" alt="Marvel Guide" width={640} height={135} priority sizes="200px" />
        </Link>
        <nav className="tabsnav" aria-label="Pages">
          {TABS.map((t) => (
            <Link key={t.href} href={t.href} aria-current={tabActive(pathname, t.href) ? "page" : undefined}>
              {t.label}
            </Link>
          ))}
          <details className="more-tab" ref={moreRef}>
            <summary className={MORE_LINKS.some((item) => pathname === item.href) ? "on" : undefined}>More</summary>
            <div>
              {MORE_LINKS.map((item) => (
                <Link key={item.href} href={item.href} aria-current={here(item.href)}>
                  {item.label}
                </Link>
              ))}
            </div>
          </details>
        </nav>
        <button type="button" className="hdr-search" onClick={openSearch} aria-label="Search" title="Search">
          <Icon name="search" />
        </button>
        <details className="menu" ref={menuRef}>
          <summary aria-label="Menu">
            <span className="bars" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          </summary>
          <nav aria-label="All pages">
            <Link className="menu-home" href="/" aria-current={here("/")}>
              Home
            </Link>
            {MENU.map((group) => (
              <div key={group.title}>
                <b>{group.title}</b>
                {group.items.map((item) => (
                  <Link key={item.href} href={item.href} aria-current={here(item.href)}>
                    {item.label}
                  </Link>
                ))}
              </div>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
}

type SubItem = { href: string; label: string; active: boolean };
type SubGroup = { label?: string; items: SubItem[] };

/** Second bar inside the Doomsday and MCU sections. Doomsday is split by whether you've seen the movie. */
function subnavFor(pathname: string): SubGroup[] | null {
  if (DOOMSDAY_FLOW.some((item) => item.href === pathname)) {
    const row = (items: typeof BEFORE_MOVIE) =>
      items.map((item) => ({ href: item.href, label: item.label, active: item.href === pathname }));
    return [
      { label: "Before the movie", items: row(BEFORE_MOVIE) },
      { label: "After the movie", items: row(AFTER_MOVIE) },
    ];
  }
  const [, section, first] = pathname.split("/");
  if (section === "mcu" && first) {
    return [{ items: MCU_GROUPS.map((g) => ({ href: mcuGroupHref(g), label: g.title, active: g.slug === first })) }];
  }
  return null;
}

export function Subnav() {
  const pathname = usePathname() ?? "/";
  const groups = subnavFor(pathname);
  const subRef = useRef<HTMLElement>(null);
  // Keep the active item in view on phones, where this bar scrolls sideways.
  useEffect(() => {
    const sn = subRef.current;
    const a = sn?.querySelector<HTMLElement>("a[aria-current]");
    if (sn && a) sn.scrollLeft = a.offsetLeft - sn.clientWidth / 2 + a.offsetWidth / 2;
  }, [pathname]);
  if (!groups) return null;
  return (
    <nav className="subnav" aria-label="In this section" ref={subRef}>
      <div className="wrap">
        {groups.map((group, i) => (
          <div key={group.label ?? i} className="subgroup" role="group" aria-label={group.label}>
            {group.label && <span className="lbl">{group.label}</span>}
            {group.items.map((it) => (
              <Link key={it.href} href={it.href} prefetch aria-current={it.active ? "page" : undefined}>
                {it.label}
              </Link>
            ))}
          </div>
        ))}
      </div>
    </nav>
  );
}

/** One quiet line at the bottom of every page. The full-screen chat goes without it. */
export function SiteLine() {
  const pathname = usePathname() ?? "/";
  if (pathname === "/ask") return null;
  return (
    <div className="siteline">
      <div className="wrap">
        <span>Unofficial fan site, not made by Marvel or Disney.</span>
        <Link href="/privacy">Privacy</Link>
      </div>
    </div>
  );
}
