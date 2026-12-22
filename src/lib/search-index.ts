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
  EIGHT,
  ENC,
  FAQ,
  FILMS,
  LINKS,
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
import { CREDITS, DOOM_REVEALED, DOOM_TRAILERS, DOOM_UNANSWERED, EXPLAINED, FATES, FATE_LABEL, REVIEW_SNAPSHOT } from "@/content/release";
import { AFTER_DOOMSDAY, COMICS_STORY, COMICS_VS_MOVIE } from "@/content/secret-wars-story";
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
  add("Universe", "How the universes collide", "Incursions, the open multiverse and who has crossed over", "/guide/universes", "collide-box", "orbit");
  add("Universe", "Earth-1127", "Unidentified universe in the Endgame Encore TVA incursion with Earth-10005. Not confirmed as Tobey's world", "/guide/universes", "earth-1127", "orbit");
  add("Topic", "What does Doctor Doom want?", "Trailers: stolen lives, collecting Banner, Wanda's power, and a Brand New Day scene about Strange. The film answers why he does it.", "/guide/doom", "known", "crown");
  DOOM_TRAILERS.forEach((card) =>
    add("Topic", card.h, card.p, "/guide/doom", card.id, "crown"),
  );
  DOOM_REVEALED.forEach((card) =>
    add("Topic", card.h, card.p, "/guide/doom", card.id, "crown", "doomsday", "What Doom wants"),
  );
  DOOM_UNANSWERED.forEach((card) =>
    add("Topic", card.h, `${card.tag}. ${card.p}`, "/guide/doom", card.id, "crown", "doomsday", "What Doom wants"),
  );
  add("Character", "Doctor Doom", "Robert Downey Jr. · Victor von Doom, the villain of Avengers: Doomsday", "/guide/characters", "char-doom", "crown");
  CH.forEach((h) =>
    add(
      "Character",
      h.n,
      `${h.rm ? "Rumored · " : h.tz ? "Set up on screen · " : h.inf ? "In the film · " : ""}${h.a}${h.s ? " · " + h.s : ""} · ${teamName[h.tm]} · Meet them in ${h.meet}`,
      "/guide/characters",
      `char-${h.id}`,
      "users",
    ),
  );
  add("Section", "The watch list", "Weekend sprint ending with Doomsday, official Disney+ 15, deep cuts", "/guide/watch", undefined, "monitor-play");
  add("Section", "Who's colliding — three universes", "Earth-616, Earth-828, Earth-10005", "/guide/universes", undefined, "orbit");
  add("Section", "Doomsday roster", "Confirmed cast and rumored names", "/guide/characters", undefined, "users");

  /* FAQ & links */
  FAQ.forEach((q, i) =>
    add("FAQ", q.q, faqPlain(q.a), "/faq", `faq-${i + 1}`, "circle-help", q.sp ? "doomsday" : undefined, q.sp ? "Doomsday FAQ" : undefined),
  );
  EXPLAINED.forEach((ch) =>
    add(
      "Story",
      ch.title,
      `${ch.happened} ${ch.matters} ${ch.open} ${ch.next}`,
      "/doomsday/explained",
      ch.id,
      "book-open",
      "doomsday",
      "Doomsday explained",
    ),
  );
  FATES.forEach((f) =>
    add(
      "Character",
      `${f.name} after Doomsday`,
      `${FATE_LABEL[f.status]} · ${f.where} · ${f.summary} Secret Wars: ${f.sequel === "named-on-screen" ? "named on screen" : "not confirmed"}`,
      "/doomsday/fates",
      `fate-${f.id}`,
      "users",
      "doomsday",
      "Where is everyone now?",
    ),
  );
  add(
    "Topic",
    "Doomsday reviews and box office",
    `Retrieved ${REVIEW_SNAPSHOT.retrieved}. Tomatometer ${REVIEW_SNAPSHOT.critics.value} is the share of positive reviews, not an average out of 100. Verified audience ${REVIEW_SNAPSHOT.audience.value}. Metacritic ${REVIEW_SNAPSHOT.metacritic.value}. CinemaScore ${REVIEW_SNAPSHOT.cinemascore.value}. Opening weekend ${REVIEW_SNAPSHOT.weekend.value} domestic. Worldwide ${REVIEW_SNAPSHOT.worldwide.value}.`,
    "/doomsday/reviews",
    undefined,
    "gauge",
  );
  AFTER_DOOMSDAY.forEach((ch) =>
    add("Story", ch.title, ch.paras.join(" "), "/secret-wars", ch.id, "crown", "doomsday", "After Doomsday"),
  );
  add(
    "Story",
    "Comics and the movie",
    COMICS_VS_MOVIE.join(" "),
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
      `${scene.who}. ${scene.body} ${scene.note}`,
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
    "Connection map",
    "Iron Man → The Avengers → Thanos → Time Heist → The Multiverse → Doomsday, across the Infinity and Multiverse Sagas",
    mcu("e-map"),
    "cmap",
    "network",
  );
  add("Diagram", "The Sacred Timeline", "Before, Loki's break, and the branching multiverse", mcu("e-tva"), "tsvg", "git-branch");
  ORDERS.forEach((o) => add("Watch order", o.n, `${o.s} — ${o.p}`, mcu("e-orders"), o.id, "route"));
  EIGHT.forEach((e) => add("Doomsday checklist", e.n, e.p, mcu("e-road"), e.id, "list-checks"));
  add("Topic", "Avengers: Doomsday & Secret Wars", "The two-film finale: Dec 18, 2026 and Dec 17, 2027", mcu("e-road"), "e-finale", "layers");
  add("Feature", "Tony Stark", "Iron Man — the man who started it all, 2008–2019; RDJ returns as Doom", mcu("e-road"), "e-tony", "star");

  /* News (hand-written keywords, as in legacy) */
  const news = (title: string, text: string, target: string, icon: string, type = "Latest") =>
    add(type, title, text, "/news", target, icon);
  news(
    "Opening weekend: a record, and a split",
    "Opening weekend $365 million domestic, $977.2 million worldwide, Tomatometer 39 percent, audience 82 percent, CinemaScore B, Metacritic 38",
    "news-opening",
    "gauge",
  );
  news(
    "Feige thanked the theaters. The Russos thanked the crowd",
    "Kevin Feige, Russo brothers, exhibition, theater workers, Dune Part Three",
    "news-thanks",
    "users",
  );
  news(
    "Secret Wars stays on December 17, 2027",
    "Kevin Feige, Louis D'Esposito, cameras January 6, Pinewood, Black Panther, young X-Men, Russo all options",
    "news-sw-date",
    "crown",
  );
  news(
    "Some Secret Wars footage was shot during Doomsday",
    "Kevin Feige, New Rockstars, crossboarding, full production new year",
    "news-sw-footage",
    "crown",
  );
  news(
    "Russo: all options are on the table",
    "Anthony Russo, Vanity Fair, Secret Wars date, Feige confident",
    "news-sw-options",
    "crown",
  );
  news(
    "Nick Fury missed Doomsday. Jackson expects the next one",
    "Samuel L. Jackson, Nick Fury, Entertainment Weekly, Secret Wars",
    "news-fury",
    "users",
  );
  news(
    "God Emperor Doom will return",
    "End card, Secret Wars, Stark Solutions, Infinity Vision, Battleworld setup",
    "news-sw-card",
    "crown",
  );
  news(
    "Marvel's accounts moved to Battleworld",
    "Instagram, ALL HAIL GOD EMPEROR DOOM, Battleworld, Valhalla, Thor, Loki, Ant-Man, Hawkeye, Black Widow, Natasha, Shang-Chi, Ms. Marvel",
    "news-ig",
    "crown",
  );
  news(
    "The extra scene is now on every screen",
    "Infinity Vision exclusive, Disney heard the fans, post-credits, Red Hulks, standard screens",
    "news-iv",
    "eye",
  );
  news(
    "The film calls him James",
    "Steve and Peggy's son, trailer said Steven Grant Rogers, Wesley Holloway",
    "news-james",
    "users",
  );
  news("The yellow lightning is the Odinforce", "Thor, posters, the film names the power", "news-odinforce", "zap");
  news("Stolen lives means Steve's", "Doom, Peggy, Earth-828, the marketing line", "news-stolen", "crown");
  news("Eleven Doomsday posters, one fight", "Marvel Studios poster set, Nightcrawler, Sentinels, Doombots, Thor yellow lightning, Steve Mjolnir, team-up pairs", "news-posters", "zap");
  news("Magneto goes for Doom's mask", "TV spot, He is extinction, Latveria, Stormbreaker, Latverian Witches", "news-spot", "zap");
  news(
    "Brand New Day re-release post-credits scene (spoiler)",
    "Doctor Strange, Wong, Doom, incursions, Sanctum Sanctorum",
    "news-bnd",
    "zap",
  );
  news("The Variety quote on Strange is out of date", "Benedict Cumberbatch, Secret Wars, Brand New Day re-release", "news-strange", "zap");
  news("Marvel did not apologize for releasing Doomsday", "fake apology, Lead Stories, X post, Debunked", "news-fake-apology", "zap");
  news("Runtime: 2h 30m (150 min)", "Rotten Tomatoes listing, Omelete report, how long is Doomsday", "news-runtime", "clock");
  news("Release: Dec 16 in many countries, Dec 18 in the US", "UK 6am screenings, Japan December 18, some markets December 17, Marvel.com US date", "news-release", "calendar");
  news("The premiere already happened", "Intuit Dome, December 14, green carpet, Disney+ YouTube TikTok", "news-premiere", "calendar");
  news("Doom and Sue Storm have a history", "Robert Downey Jr., Vanessa Kirby, Pedro Pascal, London press, Fantastic Four", "news-sue", "zap");
  news("Did you do this, Victor?", "official clip, Doom questioned by an old friend, unnamed", "news-victor", "zap");
  news("Thor's speech and Bucky's joke", "written the day before, New Avengers, Sebastian Stan, Chris Hemsworth", "news-tour", "users");
  news("The cut was locked before release", "Anthony Russo, picture locked, additional photography, September 2025 wrap", "news-locked", "clock");
  news("There is one Victor von Doom", "Joe Russo, Cillian Murphy theory, Robert Downey Jr. is the only Doom", "news-one-doom", "crown");
  news("Feige: the Avengers are back together", "Empire interview, Sam Wilson leads the team, Captain America", "news-feige", "users");
  news("The Hulk is in Doomsday", "Mark Ruffalo, Bruce Banner, Hollywood Reporter", "news-hulk", "zap");
  news("Endgame: Encore now on Disney+", "new scenes, post-credits scene, Loki, Owen Wilson", "news-encore", "tv");
  news("The $400 million weekend did not happen", "forecast $400 million domestic, actual $365 million, $977.2 million worldwide, Brand New Day $360 million", "news-boxoffice", "zap");
  news(
    "VisionQuest finale post-credits scene (spoiler)",
    "Episode 8 “Forever” — the scene that sets up Avengers: Doomsday. Wanda, Doctor Doom, Scarlet Witch",
    "news-wanda",
    "zap",
  );
  news("How VisionQuest ended (recap)", "Ultron, Jocasta, The Client, Tommy, Billy, Vision revived, Ultron post-credits", "news-finale", "tv");
  news("Yellow lightning was the Odinforce", "Shanghai billboard and the posters; the film names the power", "rumor-thor", "zap", "Debunked");
  news("Anthony Mackie name-drops Paul Bettany", "Vision in Doomsday?", "rumor-vision", "zap", "Rumor");
  news("Stitch Cosbi toys: Scarlet Witch, Thanos, Ghost Rider", "Hot Toys Doomsday collectibles", "rumor-stitch", "zap", "Rumor");
  news("Kate Bishop is back", "Hailee Steinfeld, Cassie Lang, Kamala Khan is in the movie", "news-kate", "users");
  news("PG-13 with bloody images", "MPA rating, violence, language", "news-rating", "zap");
  news("Domestic presales reached $240 million", "Hollywood Reporter, Hugh Johnston $50 million was three months out", "news-presales", "zap");
  news("Endgame Encore: Loki, Banner, incursions", "Earth-1127, 3000 incursions, Doom collects Banner", "news-encore-tva", "tv");
  news("Doom is not a Tony Stark variant", "Kevin Feige, Victor von Doom", "news-doom-tony", "crown");

  add("Quiz", "Marvel quizzes", "Quiz hub, categories, daily challenge, timeline games", "/quizzes", "quiz-hub", "circle-help");
  add("Quiz", "Are you ready for Avengers: Doomsday?", "24 questions, readiness test, watch recommendations", "/doomsday/quiz", "doomsday-quiz", "flame");
  add("Quiz", "Daily Marvel quiz", "Five questions that change each UTC day", "/quizzes/daily", "quiz-daily", "calendar");
  add("Quiz", "Doctor Doom quiz", "Comics history, Latveria, Secret Wars, separate from the movie score", "/quizzes/doctor-doom", "quiz-doctor-doom", "crown");
  add("Quiz", "X-Men trivia", "Legacy Fox films, Xavier, Magneto", "/quizzes/x-men", "quiz-x-men", "users");
  add("Quiz", "Fantastic Four trivia", "Earth-828, First Steps, Reed Sue Johnny Ben", "/quizzes/fantastic-four", "quiz-fantastic-four", "orbit");
  add("Quiz", "Hard Marvel trivia", "The difficult questions from the bank", "/quizzes/hard", "quiz-hard", "gauge");
  add("Quiz", "Easy Marvel trivia", "Ten easy questions, a warm-up from the bank", "/quizzes/easy", "quiz-easy", "play");
  add("Quiz", "Infinity Saga quiz", "Iron Man through Endgame", "/quizzes/infinity-saga", "quiz-infinity-saga", "gem");
  add("Quiz", "MCU trivia questions", "Mixed questions from films and series already out", "/quizzes/mcu", "quiz-mcu", "clapperboard");
  add("Quiz", "Doomsday predictions", "Yes or no picks saved on this device, no public tally", "/doomsday/predictions", "doomsday-predictions", "sparkles");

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
      "Doomsday checklist": "Guide",
      Feature: "Guide",
      "Time-travel rule": "Lore",
      "Infinity Stone": "Stone",
      "Power tier": "Power",
    }) as Record<string, string>
  )[t] ?? t;
