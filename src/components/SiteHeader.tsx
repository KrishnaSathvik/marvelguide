"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { DOOMSDAY_EXTRA, DOOMSDAY_FLOW, MCU_GROUPS, MORE_LINKS, mcuGroupHref, TABS } from "@/lib/routes";
import { openSearch } from "@/lib/search-events";
import { Icon } from "./Icon";

function tabActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  if (href === "/guide/story") {
    return (
      pathname.startsWith("/guide") ||
      (pathname.startsWith("/doomsday") && !pathname.startsWith("/doomsday/quiz") && !pathname.startsWith("/doomsday/predictions"))
    );
  }
  if (href === "/quizzes") return pathname.startsWith("/quizzes") || pathname.startsWith("/doomsday/quiz") || pathname.startsWith("/doomsday/predictions");
  if (href === "/secret-wars") return pathname.startsWith("/secret-wars");
  if (href === "/mcu/basics/what-is-the-mcu") return pathname.startsWith("/mcu");
  return pathname === href || pathname.startsWith(href + "/");
}

type SubItem = { href: string; label: string; active: boolean };

/** Sub-nav only inside a section (never on the hub/overview pages). */
function subnavFor(pathname: string): { items: SubItem[] } | null {
  const [, section, first] = pathname.split("/");
  const inGuide = section === "guide" && first;
  const inDoomsday = DOOMSDAY_EXTRA.some((item) => pathname === item.href || pathname.startsWith(item.href + "/"));
  if (inGuide || inDoomsday) {
    return {
      items: DOOMSDAY_FLOW.map((item, i) => ({
        href: item.href,
        label: `${i + 1} ${item.label}`,
        active: pathname === item.href,
      })),
    };
  }
  if (section === "mcu" && first) {
    return {
      items: MCU_GROUPS.map((g, i) => ({
        href: mcuGroupHref(g),
        label: `${i + 1} ${g.title}`,
        active: g.slug === first,
      })),
    };
  }
  return null;
}

export function SiteHeader() {
  const pathname = usePathname() ?? "/";
  const moreRef = useRef<HTMLDetailsElement>(null);
  return (
    <>
      <header className="topbar">
        <div className="wrap">
          <Link className="logo" href="/" aria-label="Marvel Guide home">
            <Image className="logo-full" src="/brand/wordmark.png" alt="Marvel Guide" width={640} height={135} priority sizes="200px" />
            <Image className="logo-mark" src="/brand/favicon.png" alt="" width={48} height={48} priority />
          </Link>
          <nav className="tabsnav" aria-label="Pages">
            {TABS.map((t) => (
              <Link key={t.href} href={t.href} className={"homeOnly" in t ? "hm" : undefined} aria-current={tabActive(pathname, t.href) ? "page" : undefined}>
                <span className="lg">{t.label}</span>
                <span className="sm">{t.short}</span>
              </Link>
            ))}
            <details className="more-tab" ref={moreRef}>
              <summary className={MORE_LINKS.some((item) => pathname === item.href || pathname.startsWith(item.href + "/")) ? "on" : undefined}>
                <span className="lg">More</span>
                <span className="sm">More</span>
              </summary>
              <div>
                {MORE_LINKS.map((item) => (
                  <Link key={item.href} href={item.href} aria-current={pathname === item.href || pathname.startsWith(item.href + "/") ? "page" : undefined} onClick={() => moreRef.current && (moreRef.current.open = false)}>
                    {item.label}
                  </Link>
                ))}
              </div>
            </details>
          </nav>
          <button type="button" className="hdr-search" onClick={openSearch} aria-label="Search (press /)" title="Search (/)">
            <Icon name="search" />
          </button>
        </div>
      </header>
    </>
  );
}

export function Subnav() {
  const pathname = usePathname() ?? "/";
  const sub = subnavFor(pathname);
  const subRef = useRef<HTMLElement>(null);
  // Keep the active sub-nav item visible on phones, where the sub-nav scrolls sideways (as in legacy).
  useEffect(() => {
    const sn = subRef.current;
    const a = sn?.querySelector<HTMLElement>("a[aria-current]");
    if (sn && a) sn.scrollLeft = a.offsetLeft - sn.clientWidth / 2 + a.offsetWidth / 2;
  }, [pathname]);
  if (!sub) return null;
  return (
    <nav className="subnav" aria-label="Sections" ref={subRef}>
      <div className="wrap">
        {sub.items.map((it) => (
          <Link key={it.href} href={it.href} prefetch aria-current={it.active ? "page" : undefined}>
            {it.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
