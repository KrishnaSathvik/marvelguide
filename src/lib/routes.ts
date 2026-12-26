import GROUPS from "@data/site/GROUPS.json";

/** Header tabs. Posters, FAQ and links sit under More on a computer, and in the menu on a phone. */
export const TABS = [
  { href: "/", label: "Home" },
  { href: "/guide/story", label: "Doomsday" },
  { href: "/secret-wars", label: "Secret Wars" },
  { href: "/mcu/basics/what-is-the-mcu", label: "MCU Explained" },
  { href: "/quizzes", label: "Quiz" },
  { href: "/news", label: "News" },
] as const;

export const MORE_LINKS = [
  { href: "/posters", label: "Posters" },
  { href: "/faq", label: "FAQ" },
  { href: "/links", label: "Links" },
] as const;

export const GUIDE_STEPS = [
  { slug: "story", legacyId: "story", label: "Story so far", title: "The story so far" },
  { slug: "watch", legacyId: "watch", label: "Watch list", title: "What to watch" },
  { slug: "universes", legacyId: "universes", label: "Universes", title: "The three universes" },
  { slug: "characters", legacyId: "roster", label: "Cast", title: "Cast" },
  { slug: "doom", legacyId: "doom", label: "Why Doom did it", title: "Why Doom did it" },
] as const;

export type FlowItem = { href: string; label: string; title: string };

/** Safe to read before the movie. */
export const BEFORE_MOVIE: FlowItem[] = GUIDE_STEPS.filter((step) => step.slug !== "doom").map((step) => ({
  href: `/guide/${step.slug}`,
  label: step.label,
  title: step.title,
}));

/** These give the movie away. Credits scenes live on the ending page. */
export const AFTER_MOVIE: FlowItem[] = [
  { href: "/doomsday/explained", label: "Ending", title: "The ending explained" },
  { href: "/guide/doom", label: "Why Doom did it", title: "Why Doom did it" },
  { href: "/doomsday/fates", label: "Who's left", title: "Who's left" },
  { href: "/doomsday/reviews", label: "Reviews", title: "Reviews and box office" },
];

/** Doomsday pages in reading order, used by the section bar and the Back / Next links. */
export const DOOMSDAY_FLOW: FlowItem[] = [...BEFORE_MOVIE, ...AFTER_MOVIE];

/** Back and Next for a Doomsday page. The first page goes back to Home, the last goes on to Secret Wars. */
export function doomsdayNeighbors(href: string) {
  const i = DOOMSDAY_FLOW.findIndex((item) => item.href === href);
  const prev = DOOMSDAY_FLOW[i - 1];
  const next = DOOMSDAY_FLOW[i + 1];
  return {
    prev: prev ? { href: prev.href, title: prev.title } : { href: "/", title: "Home" },
    next: next ? { href: next.href, title: next.title } : { href: "/secret-wars", title: "Secret Wars" },
  };
}

export type GuideStep = (typeof GUIDE_STEPS)[number];

/** Legacy group id → URL slug. */
const GROUP_SLUG: Record<string, string> = {
  "g-basics": "basics",
  "g-infinity": "infinity-saga",
  "g-characters": "characters",
  "g-multiverse": "multiverse",
  "g-toolkit": "toolkit",
};

/** Legacy chapter id (e-*) → URL slug. */
const CHAPTER_SLUG: Record<string, string> = {
  "e-mcu": "what-is-the-mcu",
  "e-phases": "phases",
  "e-films": "films",
  "e-series": "series",
  "e-stones": "infinity-stones",
  "e-infinity": "snap-and-blip",
  "e-heroes": "directory",
  "e-villains": "villains",
  "e-teams": "teams",
  "e-power": "power-scale",
  "e-tva": "tva",
  "e-multiverse": "multiverse",
  "e-time": "time-travel",
  "e-tech": "tech",
  "e-orders": "watch-orders",
};

/** Short names for the section bar, where all the pages share one row. */
const CHAPTER_LABEL: Record<string, string> = {
  "e-mcu": "What it is",
  "e-phases": "Phases",
  "e-films": "Films",
  "e-series": "Shows",
  "e-stones": "Stones",
  "e-infinity": "Thanos",
  "e-heroes": "Characters",
  "e-villains": "Villains",
  "e-teams": "Teams",
  "e-power": "Strongest",
  "e-multiverse": "Multiverse",
  "e-tva": "TVA",
  "e-time": "Time travel",
  "e-tech": "Gear",
  "e-orders": "Watch orders",
};

export type McuChapter = { slug: string; legacyId: string; title: string; label: string };
export type McuGroup = {
  slug: string;
  legacyId: string;
  title: string;
  icon: string;
  description: string;
  chapters: McuChapter[];
};

export const MCU_GROUPS: McuGroup[] = GROUPS.map((g) => ({
  slug: GROUP_SLUG[g.id],
  legacyId: g.id,
  title: g.n,
  icon: g.i,
  description: g.d,
  chapters: (g.ch as [string, string][]).map(([id, title]) => ({
    slug: CHAPTER_SLUG[id],
    legacyId: id,
    title,
    label: CHAPTER_LABEL[id] ?? title,
  })),
}));

export const findGroup = (slug: string) => MCU_GROUPS.find((g) => g.slug === slug);
export const findStep = (slug: string) => GUIDE_STEPS.find((s) => s.slug === slug);

/** A section opens on its first chapter. The group URL is only a redirect. */
export function mcuGroupHref(group: McuGroup) {
  const chapter = group.chapters[0];
  return `/mcu/${group.slug}/${chapter.slug}`;
}

export const MCU_HOME = mcuGroupHref(MCU_GROUPS[0]);

const MCU_LAST_GROUP = MCU_GROUPS[MCU_GROUPS.length - 1];
const MCU_LAST_CHAPTER = MCU_LAST_GROUP.chapters[MCU_LAST_GROUP.chapters.length - 1];

/** Last MCU Explained page. The header order continues from here into Posters. */
export const MCU_END = {
  href: `/mcu/${MCU_LAST_GROUP.slug}/${MCU_LAST_CHAPTER.slug}`,
  title: MCU_LAST_CHAPTER.title,
};

/**
 * Old single-page hash links (#watch, #g-basics, #e-films …) → new URLs.
 * Hashes never reach the server, so <HashRedirect/> applies this on the client.
 * `null` = recognised but intentionally not redirected (just drop the hash).
 */
export function legacyHashTarget(hash: string): string | null | undefined {
  const id = hash.replace(/^#/, "");
  if (!id) return undefined;
  const fixed: Record<string, string | null> = {
    home: "/",
    hero: "/",
    guide: "/guide/story",
    "guide-top": "/guide/story",
    encyclopedia: "/mcu/basics/what-is-the-mcu",
    news: "/news",
    faq: "/faq",
    links: "/links",
    official: "/links",
    edit: null,
    theories: "/guide/doom",
    "e-road": "/secret-wars",
    "e-map": "/mcu/basics/phases",
    cmap: "/mcu/basics/phases",
  };
  if (id in fixed) return fixed[id];
  const step = GUIDE_STEPS.find((s) => s.legacyId === id);
  if (step) return `/guide/${step.slug}`;
  for (const g of MCU_GROUPS) {
    if (g.legacyId === id) return mcuGroupHref(g);
    const ch = g.chapters.find((c) => c.legacyId === id);
    if (ch) return `/mcu/${g.slug}/${ch.slug}`;
  }
  if (id.startsWith("film-")) return `/mcu/basics/films#${id}`;
  if (id.startsWith("series-")) return `/mcu/basics/series#${id}`;
  if (id.startsWith("news-")) return `/news#${id}`;
  return undefined;
}
