/**
 * Global search index, built from the content modules (same entries as the legacy `add(...)` calls).
 * Each entry points at a real page plus the element id to scroll to.
 */
import {
  CAST,
  CH,
  DIR,
  DIRT,
  EARTHS,
  ENC,
  FAQ,
  FILMS,
  LINKS,
  NEWS,
  ORDERS,
  POSTERS,
  SERIES,
  slug,
  STORY,
  TEAMS,
  TEAMS_E,
  TIERS,
  UNIS,
  VILLAINS,
  VROWS,
  WATCH,
} from "@/content";
import { CREDITS, DOOM_REVEALED, DOOM_UNANSWERED, EXPLAINED, FATES, FATE_LABEL, REVIEW_SNAPSHOT } from "@/content/release";
import { AFTER_DOOMSDAY, COMICS_STORY, COMICS_VS_MOVIE, KNOWN } from "@/content/secret-wars-story";
import type { SpoilerKind } from "@/lib/spoiler-prefs";
import { faqPlain } from "./faq";
import { DOOM_POSTERS, POSTER_PAGE_SIZE, posterPageHref, postersNewestFirst } from "./poster-pages";
import { MCU_GROUPS, mcuGroupHref } from "./routes";

export type SearchItem = {
  type: string;
  title: string;
  text: string;
  /** Page path, without hash. */
  path: string;
  /** Element id on that page (omit to land at the top). */
  target?: string;
  icon: string;
  /** Set when the title or text gives away Doomsday or a comic plot. */
  spoiler?: SpoilerKind;
  /** Title to show while that spoiler is hidden. */
  safeTitle?: string;
};

/** MCU chapter id → that chapter's own URL. */
const CHAPTER_PATH: Record<string, string> = Object.fromEntries(
  MCU_GROUPS.flatMap((g) => g.chapters.map((c) => [c.legacyId, `/mcu/${g.slug}/${c.slug}`])),
);
const mcu = (chapter: string) => CHAPTER_PATH[chapter];

const ETYPE: Record<string, [string, string, string]> = {
  // ENC key: [type, icon, chapter]
  "e-mcu": ["Topic", "compass", "e-mcu"],
  "e-phases": ["Phase", "layers", "e-phases"],
  "e-stones": ["Infinity Stone", "gem", "e-stones"],
  "e-infinity": ["Event", "zap", "e-infinity"],
  "e-tva": ["Term", "git-branch", "e-tva"],
  "e-multiverse-rows": ["Term", "orbit", "e-multiverse"],
  "e-time": ["Term", "hourglass", "e-time"],
  "e-tech": ["Tech", "cpu", "e-tech"],
};

const teamName = Object.fromEntries(TEAMS.map((t) => [t.k, t.n]));

function build(): SearchItem[] {
  const out: SearchItem[] = [];
  const add = (
    type: string,
    title: string,
    text: string,
    path: string,
    target: string | undefined,
    icon: string,
    spoiler?: SpoilerKind,
    safeTitle?: string,
  ) => out.push({ type, title, text, path, target, icon, spoiler, safeTitle });

  /* Guide */
  STORY.forEach((s, i) => add("Story", s.h, `${s.y} · ${s.w} — ${s.what}`, "/guide/story", `story-${i + 1}`, "book-open"));
  WATCH.forEach((x) => add("Watch list", x.n, `${x.y} · ${x.t} — ${x.why}`, "/guide/watch", `watch-${x.id}`, "monitor-play"));
  UNIS.forEach((u) => add("Universe", `${u.code} — ${u.tag}`, u.what, "/guide/universes", `uni-${u.k}`, "orbit"));
  add("Universe", "How the universes collide", "Why universes crash into each other, and who has crossed over", "/guide/universes", "collide-box", "orbit");
  add("Universe", "Earth-1127", "The mystery world from Endgame: Encore. Marvel has not said which one it is", "/guide/universes", "earth-1127", "orbit");
  add("Topic", "Why Doom did it", "What Doctor Doom wants, why he blames Steve Rogers, and the questions the movie leaves open", "/guide/doom", undefined, "crown", "doomsday");
  [...DOOM_REVEALED, ...DOOM_UNANSWERED].forEach((card) =>
    add("Topic", card.h, card.p, "/guide/doom", card.id, "crown", "doomsday", "Why Doom did it"),
  );
  add("Character", "Doctor Doom", "Robert Downey Jr. · Victor von Doom, the villain of Avengers: Doomsday", "/guide/characters", "char-doom", "crown");
  // Surprise appearances are left to the Who's left entries, which are marked as spoilers.
  CH.filter((h) => !h.inf).forEach((h) =>
    add(
      "Character",
      h.n,
      `${h.a}${h.s ? " · " + h.s : ""} · ${teamName[h.tm]} · Meet them in ${h.meet}`,
      "/guide/characters",
      `char-${h.id}`,
      "users",
    ),
  );
  add("Section", "The watch list", "Six titles for one weekend, Disney+'s own list of 15, or the extras", "/guide/watch", undefined, "monitor-play");
  add("Section", "The three universes in Doomsday", "Earth-616, Earth-828, Earth-10005", "/guide/universes", undefined, "orbit");
  add("Section", "Who's in Doomsday", "Every announced character, and where to meet them first", "/guide/characters", undefined, "users");

  /* FAQ & links */
  FAQ.forEach((q, i) =>
    add("FAQ", q.q, faqPlain(q.a), "/faq", `faq-${i + 1}`, "circle-help", q.sp ? "doomsday" : undefined, undefined),
  );
  EXPLAINED.forEach((ch) =>
    add(
      "Story",
      ch.title,
      `${ch.paras.join(" ")} ${ch.still ?? ""}`.trim(),
      "/doomsday/explained",
      ch.id,
      "book-open",
      "doomsday",
      "The ending explained",
    ),
  );
  FATES.forEach((f) =>
    add(
      "Character",
      `${f.name} after Doomsday`,
      `${FATE_LABEL[f.status]} · ${f.where} · ${f.summary} ${f.detail} Secret Wars: ${f.sequel === "named-on-screen" ? "named on screen" : "not confirmed"}`,
      "/doomsday/fates",
      `fate-${f.id}`,
      "users",
      "doomsday",
    ),
  );
  add(
    "Topic",
    "Doomsday reviews and box office",
    `Checked ${REVIEW_SNAPSHOT.retrieved}. ${[...REVIEW_SNAPSHOT.people, ...REVIEW_SNAPSHOT.money].map((x) => `${x.label}: ${x.value} (${x.source}). ${x.detail}`).join(" ")}`,
    "/doomsday/reviews",
    undefined,
    "gauge",
  );
  add("Topic", "Avengers: Secret Wars", KNOWN.map((k) => `${k.h}: ${k.p}`).join(" "), "/secret-wars", "known", "crown");
  AFTER_DOOMSDAY.forEach((ch) =>
    add("Story", ch.title, ch.paras.join(" "), "/secret-wars", ch.id, "crown", "doomsday", "How Doomsday sets up Secret Wars"),
  );
  add(
    "Story",
    "Comics and the movie",
    COMICS_VS_MOVIE.map((row) => `${row.h}. Comic: ${row.comic} Movie: ${row.movie}`).join(" "),
    "/secret-wars",
    "compare",
    "crown",
    "comics",
    "Secret Wars comics",
  );
  COMICS_STORY.forEach((ch) =>
    add("Story", ch.title, ch.paras.join(" "), "/secret-wars", ch.id, "crown", "comics", "Secret Wars comics"),
  );
  CREDITS.forEach((scene) =>
    add(
      "Topic",
      `Doomsday credits: ${scene.title}`,
      scene.body,
      "/doomsday/explained",
      scene.id,
      "film",
      "doomsday",
      "Credits scenes",
    ),
  );
  LINKS.forEach((l, i) => add("Official link", l.b, `${l.k} — ${l.s}`, "/links", `link-${i}`, "external-link"));

  /* MCU Explained */
  Object.entries(ENC).forEach(([k, list]) => {
    const [type, icon, chapter] = ETYPE[k];
    list.forEach((r) =>
      add(type, r.title, (r.sub ? r.sub + " — " : "") + r.blocks.map((b) => b[1]).join(" "), mcu(chapter), r.id, icon),
    );
  });
  VROWS.forEach((r) => add("Villain", r.title, `${r.sub} — ${r.blocks.map((b) => b[1]).join(" ")}`, mcu("e-villains"), r.id, "skull"));
  DIR.forEach((c) => add("Character", c.n, `${c.r} · ${c.a} · ${DIRT[c.t]} — ${c.d}`, mcu("e-heroes"), `dir-${slug(c.n)}`, "users"));
  MCU_GROUPS.forEach((g) => add("Encyclopedia part", `MCU Explained: ${g.title}`, g.description, mcuGroupHref(g), undefined, g.icon));
  add(
    "Poster",
    "Doomsday posters",
    "Solo posters: Steve Rogers, Thor, Doctor Doom, Yelena Belova, Bucky Barnes, Professor X, Magneto. Pairs: Reed and Xavier, Bucky and Shang-Chi, M'Baku and Nightcrawler, Thor and Steve, Magneto and Shuri, Sam and Cyclops, Sue and Namor, Gambit and Yelena, Red Guardian and Ant-Man, Loki and Mystique",
    "/posters",
    DOOM_POSTERS[0].id,
    "film",
  );
  let posterAt = DOOM_POSTERS.length;
  postersNewestFirst(POSTERS).forEach((p) => {
    const page = Math.floor(posterAt / POSTER_PAGE_SIZE) + 1;
    posterAt += p.posters.length;
    add("Poster", `${p.title} posters`, `${p.year} · ${p.posters.length} posters`, posterPageHref(page), p.id, "film");
  });
  FILMS.forEach((f) =>
    add(
      "Film",
      f.n,
      `${f.y} · Phase ${f.ph}${f.up ? " · Upcoming" : ""}${f.star ? " · Saga milestone" : ""}${CAST[f.id] ? " · " + CAST[f.id].join(", ") : ""}`,
      mcu("e-films"),
      f.id,
      "film",
    ),
  );
  SERIES.forEach((s) => add("Series", s.n, `${s.y} — ${s.p}`, mcu("e-series"), s.id, "tv"));
  VILLAINS.forEach((v) => add("Villain", v.n, `${v.p} · ${v.sc} threat`, mcu("e-villains"), v.id, "skull"));
  TEAMS_E.forEach((t) => add("Team", t.n, `${t.e} — ${t.p} Members: ${t.m}`, mcu("e-teams"), t.id, "shield"));
  EARTHS.forEach((e) => add("Universe", `${/^\d/.test(e.n) ? "Earth-" + e.n : e.n} — ${e.t}`, e.p, mcu("e-multiverse"), e.id, "globe"));
  TIERS.forEach((t, i) => add("Power tier", `${t[0]} (${t[1]})`, t[3].join(", "), mcu("e-power"), `tier-${6 - i}`, "gauge"));
  add(
    "Diagram",
    "How it all connects",
    "Iron Man → The Avengers → Thanos → Time Heist → The Multiverse → Doomsday, across the Infinity and Multiverse Sagas",
    mcu("e-map"),
    "cmap",
    "network",
  );
  add("Diagram", "The Sacred Timeline", "Before, Loki's break, and the branching multiverse", mcu("e-tva"), "tsvg", "git-branch");
  ORDERS.forEach((o) => add("Watch order", o.n, `${o.s} — ${o.p}`, mcu("e-orders"), o.id, "route"));

  /* News: straight from the stories, without the spoiler text. */
  NEWS.forEach((n) => add(n.tag === "Rumor" ? "Rumor" : "Latest", n.title, n.body.join(" "), "/news", n.id, "zap"));

  /* Quizzes */
  add("Quiz", "Marvel quizzes", "Every quiz in one place: teams, movies, comics and today's five questions", "/quizzes", undefined, "circle-help");
  add("Quiz", "Are you ready for Secret Wars?", "15 questions on Doomsday and what comes next", "/doomsday/quiz", "doomsday-quiz", "flame");
  add("Quiz", "Secret Wars guesses", "Yes or no: what happens in the next movie?", "/doomsday/predictions", "doomsday-predictions", "sparkles");
  add("Quiz", "Quiz: before Doomsday", "24 questions with no spoilers for the movie", "/quizzes/before-doomsday", undefined, "play");
  add("Quiz", "Quiz: today's five questions", "New every day", "/quizzes/daily", undefined, "calendar");
  add("Quiz", "Quiz: Doctor Doom", "Doom in the comics, Latveria and Secret Wars", "/quizzes/doctor-doom", undefined, "crown");
  add("Quiz", "Quiz: X-Men", "The X-Men films", "/quizzes/x-men", undefined, "users");
  add("Quiz", "Quiz: Fantastic Four", "Reed, Sue, Johnny and Ben", "/quizzes/fantastic-four", undefined, "orbit");
  add("Quiz", "Quiz: Infinity Saga", "Iron Man through Endgame", "/quizzes/infinity-saga", undefined, "gem");
  add("Quiz", "Quiz: hard questions", "Only for real fans", "/quizzes/hard", undefined, "gauge");

  return out;
}

export const SEARCH_INDEX = build();

/** Filter chips → item types (legacy GROUPS_S). */
export const SEARCH_GROUPS: Record<string, string[] | null> = {
  All: null,
  "Films & shows": ["Film", "Series", "Poster", "Watch list", "Watch order", "Phase"],
  People: ["Character", "Hero", "Villain", "Team"],
  Lore: ["Term", "Universe", "Infinity Stone", "Tech", "Power tier", "Event", "Topic", "Time-travel rule", "Story", "Diagram", "Encyclopedia part", "Quiz"],
  News: ["Latest", "Rumor"],
};

/** Short type label shown on each result (legacy LABEL). */
export const typeLabel = (t: string) =>
  (
    ({
      Latest: "News",
      "Encyclopedia part": "Guide",
      Section: "Guide",
      "Official link": "Link",
      "Time-travel rule": "Lore",
      "Infinity Stone": "Stone",
      "Power tier": "Power",
    }) as Record<string, string>
  )[t] ?? t;
