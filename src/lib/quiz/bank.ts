import raw from "../../../marvelguide-quiz-bank.json";
import { shuffle } from "./score";

export type QuizOption = { id: string; text: string };

export type Question = {
  id: string;
  type: "single_select";
  pack: string;
  continuity: string;
  difficulty: "easy" | "medium" | "hard";
  question: string;
  options: QuizOption[];
  correctOptionId: string;
  explanation: string;
  sourceTitle: string;
  spoilerPolicy: "released-story" | "released-comics" | "official-marketing-only";
  doomsdayReadinessTrack: string | null;
};

type ChallengeBase = {
  id: string;
  prompt: string;
  explanation: string;
  sourceTitle: string;
  spoilerPolicy: string;
};

export type Challenge =
  | (ChallengeBase & { type: "sequence"; items: string[]; correctOrder: string[] })
  | (ChallengeBase & { type: "matching"; pairs: { left: string; right: string }[] })
  | (ChallengeBase & { type: "progressive_clues"; clues: string[]; acceptedAnswers: string[] })
  | (ChallengeBase & { type: "multi_select"; options: string[]; correctAnswers: string[] })
  | (ChallengeBase & { type: "true_false"; correctAnswer: boolean });

export type Prediction = { id: string; question: string; options: ["Yes", "No"] };

export type QuizKind = "pack" | "mix" | "hard" | "easy" | "daily" | "challenges" | "review";

export type QuizPageInfo = {
  slug: string;
  title: string;
  /** Search-result title. The layout adds " · Marvel Guide". */
  seoTitle: string;
  /** Search-result description. Kept off the page so the quiz stays simple. */
  seoDescription: string;
  kicker: string;
  lede: string;
  kind: QuizKind;
  packId?: string;
  comics?: boolean;
};

type Bank = {
  questions: Question[];
  challengeExamples: Challenge[];
  predictionPolls: { id: string; question: string; options: string[] }[];
  readiness: {
    tracks: { id: string; packId: string; sampleCount: number }[];
    optionalBonusPack: string;
    watchRecommendations: Record<string, string[]>;
  };
};

const bank = raw as Bank;

export const QUESTIONS: Question[] = bank.questions;
export const CHALLENGES: Challenge[] = bank.challengeExamples;
export const PREDICTIONS: Prediction[] = bank.predictionPolls.map((poll) => ({
  id: poll.id,
  question: poll.question,
  options: ["Yes", "No"],
}));

const TRACK_TITLE: Record<string, string> = {
  avengers: "Avengers and the Infinity Saga",
  multiverse: "Multiverse and the TVA",
  "x-men": "Legacy X-Men",
  "fantastic-four": "Fantastic Four",
  "new-avengers-wakanda": "New Avengers and Wakanda",
  "confirmed-cast": "Confirmed Doomsday cast",
};

/** Titles from the bank's watch list → a real page on this site. */
const WATCH_HREF: Record<string, { href: string; why: string }> = {
  "The Avengers": { href: "/mcu/basics/films#film-the-avengers", why: "The first time the team shares a fight." },
  "Avengers: Infinity War": { href: "/mcu/basics/films#film-avengers-infinity-war", why: "The Snap, and why the stones matter." },
  "Avengers: Endgame": { href: "/mcu/basics/films#film-avengers-endgame", why: "Where Steve stays, and where this story picks up." },
  Loki: { href: "/mcu/basics/series#series-loki-s1-2", why: "The TVA, and the man holding the branches." },
  "Doctor Strange in the Multiverse of Madness": {
    href: "/mcu/basics/films#film-doctor-strange-in-the-multiverse-of-madness",
    why: "Incursions, and what happened to Wanda.",
  },
  "X-Men (2000)": { href: "/guide/watch#watch-xmen", why: "Xavier, Magneto, Cyclops, and Mystique." },
  X2: { href: "/guide/watch#watch-x2", why: "Nightcrawler, and the split between Xavier and Magneto." },
  "X-Men: Days of Future Past": { href: "/guide/watch", why: "The film that rewrites the Fox timeline. It sits with the X-Men titles on the watch list." },
  "The Fantastic Four: First Steps": {
    href: "/mcu/basics/films#film-the-fantastic-four-first-steps",
    why: "Earth-828, and Doom's first scene.",
  },
  "Thunderbolts*": { href: "/mcu/basics/films#film-thunderbolts", why: "The New Avengers, before the name sticks." },
  "Black Panther: Wakanda Forever": {
    href: "/mcu/basics/films#film-black-panther-wakanda-forever",
    why: "Shuri, Namor, and Talokan.",
  },
  "Captain America: Brave New World": {
    href: "/mcu/basics/films#film-captain-america-brave-new-world",
    why: "Sam Wilson with the shield.",
  },
  "Official Doomsday cast guide": { href: "/guide/characters", why: "Who is confirmed, who is set up, and who is still a rumor." },
};

export type WatchRec = { title: string; href: string; why: string; trackId: string };

export type TrackSlice = { id: string; title: string; questionIds: string[] };

export type Asked = Question & { trackTitle?: string };

export const QUIZ_PAGES: QuizPageInfo[] = [
  {
    slug: "infinity-saga",
    title: "The Infinity Saga",
    seoTitle: "Infinity Saga Quiz",
    seoDescription:
      "MCU trivia from Iron Man through Avengers: Endgame. The Infinity Stones, the team, and the choices Avengers: Doomsday is still living with.",
    kicker: "Category",
    lede: "Iron Man through Endgame. The stones, the team, and the choices that Doomsday is still living with.",
    kind: "pack",
    packId: "infinity-saga",
  },
  {
    slug: "heroes-and-villains",
    title: "Heroes and villains",
    seoTitle: "Marvel Heroes and Villains Quiz",
    seoDescription: "Name the heroes, villains, and rivalries the MCU expects you to know before Avengers: Doomsday.",
    kicker: "Category",
    lede: "Names, rivalries, and the people a Doomsday crowd is expected to already know.",
    kind: "pack",
    packId: "heroes-and-villains",
  },
  {
    slug: "artifacts-and-locations",
    title: "Stones, artifacts, places",
    seoTitle: "Infinity Stones Quiz",
    seoDescription: "Where the Infinity Stones were hidden, what held them, and the places the MCU keeps coming back to.",
    kicker: "Category",
    lede: "Infinity Stones, the objects that held them, and the places the saga keeps coming back to.",
    kind: "pack",
    packId: "artifacts-and-locations",
  },
  {
    slug: "cosmic-and-spider-man",
    title: "Cosmic Marvel and Spider-Man",
    seoTitle: "Spider-Man and Cosmic Marvel Quiz",
    seoDescription: "Trivia on Spider-Man, the Guardians, and the cosmic corners of the MCU outside the main Avengers lineup.",
    kicker: "Category",
    lede: "Space, the webs, and the corners of the MCU that sit outside the Avengers lineup.",
    kind: "pack",
    packId: "cosmic-and-spider-man",
  },
  {
    slug: "multiverse",
    title: "The multiverse",
    seoTitle: "MCU Multiverse Quiz",
    seoDescription: "The TVA, branched timelines, and incursions. The multiverse rules Avengers: Doomsday is built on.",
    kicker: "Category",
    lede: "The TVA, branched timelines, and incursions. This is the machinery Doomsday is built on.",
    kind: "pack",
    packId: "multiverse",
  },
  {
    slug: "x-men",
    title: "Legacy X-Men",
    seoTitle: "X-Men Quiz",
    seoDescription: "Trivia on the Fox X-Men films. Xavier, Magneto, and the legacy team returning for Avengers: Doomsday.",
    kicker: "Category",
    lede: "The Fox films. Xavier, Magneto, and the team Marvel brought back for Doomsday.",
    kind: "pack",
    packId: "x-men-legacy",
  },
  {
    slug: "fantastic-four",
    title: "Fantastic Four",
    seoTitle: "Fantastic Four Quiz",
    seoDescription: "Earth-828 trivia. Reed, Sue, Johnny, Ben, and how The Fantastic Four: First Steps introduces Doctor Doom.",
    kicker: "Category",
    lede: "Earth-828. Reed, Sue, Johnny, Ben, and the first time this universe meets Doom.",
    kind: "pack",
    packId: "fantastic-four",
  },
  {
    slug: "new-avengers-and-wakanda",
    title: "New Avengers and Wakanda",
    seoTitle: "New Avengers and Wakanda Quiz",
    seoDescription: "Thunderbolts*, the New Avengers, Talokan, and Wakanda. The people standing with Sam Wilson before Doomsday.",
    kicker: "Category",
    lede: "Thunderbolts*, Talokan, and the people standing next to Sam Wilson.",
    kind: "pack",
    packId: "new-avengers-and-wakanda",
  },
  {
    slug: "doctor-doom",
    title: "Doctor Doom, the comics",
    seoTitle: "Doctor Doom Quiz",
    seoDescription: "Comics trivia on Doctor Doom, Latveria, and Secret Wars. Separate from the Avengers: Doomsday movie.",
    kicker: "Comics",
    lede: "Latveria, the Fantastic Four, and Secret Wars on the page. This round is comics. It is separate from the movie, so skipping it does not change a readiness score.",
    kind: "pack",
    packId: "doctor-doom-comics",
    comics: true,
  },
  {
    slug: "doomsday-confirmed",
    title: "Confirmed Doomsday cast",
    seoTitle: "Avengers: Doomsday Cast Quiz",
    seoDescription: "Who Marvel has confirmed for Avengers: Doomsday. Official names only, with no plot guesses.",
    kicker: "Category",
    lede: "Names Marvel has put on the official list. No plot guesses.",
    kind: "pack",
    packId: "doomsday-confirmed",
  },
  {
    slug: "films-and-series",
    title: "Movies and series",
    seoTitle: "MCU Movies and Series Quiz",
    seoDescription: "Match the story to the movie or Disney+ series, from the early MCU films through the shows.",
    kicker: "Category",
    lede: "Which story is which, from the early films through the Disney+ shows.",
    kind: "pack",
    packId: "films-and-series",
  },
  {
    slug: "legacy-and-comics",
    title: "Legacy Marvel and comics",
    seoTitle: "Marvel Comics Quiz",
    seoDescription: "Comics and legacy Marvel trivia behind the names on screen. Separate from the MCU movie continuity.",
    kicker: "Comics",
    lede: "The page, not the screen. Useful if you want the history behind a name. Movie-only fans can skip it.",
    kind: "pack",
    packId: "legacy-and-comics",
    comics: true,
  },
  {
    slug: "marvel-2026",
    title: "Marvel 2026",
    seoTitle: "Marvel 2026 Quiz",
    seoDescription:
      "Trivia on Wonder Man, Daredevil: Born Again, Spider-Man: Brand New Day, and VisionQuest. Recent-story answers stay hidden until you tap them.",
    kicker: "Category",
    lede: "Wonder Man, Daredevil: Born Again, Brand New Day, and VisionQuest. Explanations for this set stay blurred until you tap them.",
    kind: "pack",
    packId: "marvel-2026",
  },
  {
    slug: "mcu",
    title: "MCU trivia",
    seoTitle: "MCU Trivia Quiz",
    seoDescription: "A mixed MCU trivia quiz from films and series that are already out. No unreleased Avengers: Doomsday plot.",
    kicker: "Mixed",
    lede: "A mixed set from the films and series already out.",
    kind: "mix",
  },
  {
    slug: "hard",
    title: "Hard questions",
    seoTitle: "Hard MCU Quiz",
    seoDescription: "The harder MCU trivia questions. Multiple choice, with no unreleased Avengers: Doomsday plot.",
    kicker: "Hard",
    lede: "The difficult end of the bank. Still multiple choice, and no unreleased plot.",
    kind: "hard",
  },
  {
    slug: "easy",
    title: "Easy questions",
    seoTitle: "Easy MCU Quiz",
    seoDescription: "An easy MCU trivia warm-up. The same questions every time, with no unreleased movie plot.",
    kicker: "Easy",
    lede: "A warm-up. The same set every time, and no unreleased plot.",
    kind: "easy",
  },
  {
    slug: "daily",
    title: "Daily Marvel",
    seoTitle: "Daily Marvel Quiz",
    seoDescription: "A daily Marvel quiz. The same questions for everyone until the day changes. No account.",
    kicker: "Today",
    lede: "The same for everyone until the day rolls over. No account. Your score stays on this device.",
    kind: "daily",
  },
  {
    slug: "challenges",
    title: "Challenges",
    seoTitle: "Marvel Timeline Challenge",
    seoDescription: "Put MCU events in order, match a character to a clue, and take on short Marvel challenges.",
    kicker: "Rounds",
    lede: "Put a timeline back in order, match a name to a face, or take a character from one clue at a time.",
    kind: "challenges",
  },
  {
    slug: "review",
    title: "Mistake review",
    seoTitle: "Quiz Mistake Review",
    seoDescription: "Replay the Marvel quiz questions you missed on this device.",
    kicker: "Your misses",
    lede: "Questions you got wrong on this device. Get one right and it leaves the pile.",
    kind: "review",
  },
];

export type QuizLink = { href: string; title: string };

const HUB: QuizLink = { href: "/quizzes", title: "Quiz hub" };

function pageLink(page: QuizPageInfo): QuizLink {
  return { href: `/quizzes/${page.slug}`, title: page.title };
}

/** Previous and next inside the list the visitor started: a category, or a way to play. */
export function quizNeighbors(href: string): { prev: QuizLink; next: QuizLink } {
  const sets = QUIZ_PAGES.filter((page) => page.kind === "pack" || page.kind === "mix").map(pageLink);
  const ways: QuizLink[] = [
    ...QUIZ_PAGES.filter(
      (page) => page.kind === "hard" || page.kind === "daily" || page.kind === "challenges" || page.kind === "review",
    ).map(pageLink),
    { href: "/doomsday/predictions", title: "Doomsday predictions" },
    ...QUIZ_PAGES.filter((page) => page.kind === "easy").map(pageLink),
  ];
  const list = sets.some((item) => item.href === href) ? sets : ways.some((item) => item.href === href) ? ways : null;
  if (!list) return { prev: HUB, next: sets[0] ?? HUB };
  const index = list.findIndex((item) => item.href === href);
  return {
    prev: index > 0 ? list[index - 1] : HUB,
    next: index < list.length - 1 ? list[index + 1] : HUB,
  };
}

const ALIAS: Record<string, string> = {
  "x-men-legacy": "x-men",
  "doctor-doom-comics": "doctor-doom",
};

export function findQuizPage(slug: string): QuizPageInfo | undefined {
  return QUIZ_PAGES.find((page) => page.slug === slug);
}

export function quizAlias(slug: string): string | undefined {
  return ALIAS[slug];
}

export function packQuestions(packId: string): Question[] {
  return QUESTIONS.filter((q) => q.pack === packId);
}

export function questionsFor(page: QuizPageInfo): Question[] {
  switch (page.kind) {
    case "pack":
      return packQuestions(page.packId ?? "");
    case "hard":
      return QUESTIONS.filter((q) => q.difficulty === "hard");
    case "easy":
      return shuffle(
        QUESTIONS.filter((q) => q.difficulty === "easy"),
        "easy-set",
      ).slice(0, 10);
    case "mix":
      return shuffle(
        QUESTIONS.filter((q) => q.continuity === "MCU" && q.spoilerPolicy !== "released-comics"),
        "mcu-mix",
      ).slice(0, 10);
    case "daily":
    case "challenges":
    case "review":
      return [];
    default: {
      const leftover: never = page.kind;
      return leftover;
    }
  }
}

export function dailyQuestions(day: string): Question[] {
  return shuffle(QUESTIONS, `daily:${day}`).slice(0, 5);
}

export type ReadinessSet = {
  questions: Asked[];
  tracks: TrackSlice[];
  bonus: Question[];
  recommendations: WatchRec[];
};

export function readinessSet(): ReadinessSet {
  const questions: Asked[] = [];
  const tracks: TrackSlice[] = [];
  const recommendations: WatchRec[] = [];

  for (const track of bank.readiness.tracks) {
    const pool = QUESTIONS.filter((q) => q.doomsdayReadinessTrack === track.id);
    const picked = shuffle(pool, `readiness:${track.id}`).slice(0, track.sampleCount);
    const title = TRACK_TITLE[track.id] ?? track.id;
    tracks.push({ id: track.id, title, questionIds: picked.map((q) => q.id) });
    questions.push(...picked.map((q) => ({ ...q, trackTitle: title })));
    for (const name of bank.readiness.watchRecommendations[track.id] ?? []) {
      const link = WATCH_HREF[name];
      if (link) recommendations.push({ title: name, href: link.href, why: link.why, trackId: track.id });
    }
  }

  const bonus = shuffle(packQuestions(bank.readiness.optionalBonusPack), "readiness:bonus").slice(0, 4);
  return { questions, tracks, bonus, recommendations };
}

