import GROUPS from "@data/site/GROUPS.json";

/** Header tabs. `short` is used on tablets and phones so the header never wraps. Posters, FAQ, and links sit under More. */
export const TABS = [
  { href: "/", label: "Home", short: "Home", homeOnly: true },
  { href: "/guide/story", label: "Doomsday", short: "Doom" },
  { href: "/secret-wars", label: "Secret Wars", short: "Wars" },
  { href: "/mcu/basics/what-is-the-mcu", label: "MCU Explained", short: "MCU" },
  { href: "/quizzes", label: "Quiz", short: "Quiz" },
  { href: "/news", label: "News", short: "News" },
] as const;

export const MORE_LINKS = [
  { href: "/posters", label: "Posters" },
  { href: "/faq", label: "FAQ" },
  { href: "/links", label: "Links" },
] as const;

/** Pages that belong to Doomsday after the five guide steps. Credits live on Explained. */
export const DOOMSDAY_EXTRA = [
  { href: "/doomsday/explained", label: "Explained" },
  { href: "/doomsday/fates", label: "Who's left" },
  { href: "/doomsday/reviews", label: "Reviews" },
] as const;

export const GUIDE_STEPS = [
  { slug: "story", legacyId: "story", label: "Story", title: "The story so far" },
  { slug: "watch", legacyId: "watch", label: "Watch", title: "What to watch" },
  { slug: "universes", legacyId: "universes", label: "Universes", title: "The 3 universes" },
  { slug: "characters", legacyId: "roster", label: "Characters", title: "The players" },
  { slug: "doom", legacyId: "doom", label: "Motive", title: "What does Doom want?" },
] as const;

/** Numbered Doomsday flow used by the sub-nav and step crumbs. */
export const DOOMSDAY_FLOW = [
  ...GUIDE_STEPS.map((step) => ({ href: `/guide/${step.slug}`, label: step.label })),
  ...DOOMSDAY_EXTRA,
] as const;

export const doomsdayStepLabel = (href: string) => {
  const i = DOOMSDAY_FLOW.findIndex((item) => item.href === href);
  return i >= 0 ? `Step ${i + 1} of ${DOOMSDAY_FLOW.length}` : "Doomsday";
};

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
  "e-map": "connection-map",
  "e-orders": "watch-orders",
  "e-road": "road-to-doomsday",
};

export type McuChapter = { slug: string; legacyId: string; title: string };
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
