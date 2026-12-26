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

export type QuizKind = "readiness" | "pack" | "mix" | "hard" | "easy" | "daily" | "challenges" | "review";

export type QuizPageInfo = {
  slug: string;
  title: string;
  /** Search-result title. The layout adds " · Marvel Guide". */
  seoTitle: string;
  /** Search-result description. */
  seoDescription: string;
  lede: string;
  kind: QuizKind;
  packId?: string;
  comics?: boolean;
  /** Picture on the Quiz page: a key from the art map. */
  pic?: { art: string; alt: string };
};

type Bank = {
  questions: Question[];
  challengeExamples: Challenge[];
  readiness: {
    tracks: { id: string; packId: string; sampleCount: number }[];
    optionalBonusPack: string;
    watchRecommendations: Record<string, string[]>;
  };
};

const bank = raw as Bank;

export const QUESTIONS: Question[] = bank.questions;
export const CHALLENGES: Challenge[] = bank.challengeExamples;

const TRACK_TITLE: Record<string, string> = {
  avengers: "Avengers",
  multiverse: "Multiverse",
  "x-men": "X-Men",
  "fantastic-four": "Fantastic Four",
  "new-avengers-wakanda": "New Avengers and Wakanda",
  "confirmed-cast": "The cast",
};

/** Titles from the bank's watch list → a real page on this site. */
const WATCH_HREF: Record<string, { href: string; why: string }> = {
  "The Avengers": { href: "/mcu/basics/films#film-the-avengers", why: "The first time the team shares a fight." },
  "Avengers: Infinity War": { href: "/mcu/basics/films#film-avengers-infinity-war", why: "The Snap, and why the stones matter." },
  "Avengers: Endgame": { href: "/mcu/basics/films#film-avengers-endgame", why: "Where Steve stays with Peggy." },
  Loki: { href: "/mcu/basics/series#series-loki-s1-2", why: "The TVA, and how Loki holds it all together." },
  "Doctor Strange in the Multiverse of Madness": {
    href: "/mcu/basics/films#film-doctor-strange-in-the-multiverse-of-madness",
    why: "Crashing universes, and what happened to Wanda.",
  },
  "X-Men (2000)": { href: "/guide/watch#watch-xmen", why: "Meet Professor X, Magneto, Cyclops and Mystique." },
  X2: { href: "/guide/watch#watch-x2", why: "Nightcrawler, and the split between Xavier and Magneto." },
  "X-Men: Days of Future Past": { href: "/guide/watch", why: "The one that rewrites X-Men history." },
  "The Fantastic Four: First Steps": {
    href: "/mcu/basics/films#film-the-fantastic-four-first-steps",
    why: "Earth-828, and Doom's first scene.",
  },
  "Thunderbolts*": { href: "/mcu/basics/films#film-thunderbolts", why: "How the New Avengers got together." },
  "Black Panther: Wakanda Forever": {
    href: "/mcu/basics/films#film-black-panther-wakanda-forever",
    why: "Shuri, Namor, and Talokan.",
  },
  "Captain America: Brave New World": {
    href: "/mcu/basics/films#film-captain-america-brave-new-world",
    why: "Sam Wilson with the shield.",
  },
  "Official Doomsday cast guide": { href: "/guide/characters", why: "Everyone in the movie, and who plays them." },
};

export type WatchRec = { title: string; href: string; why: string; trackId: string };

export type TrackSlice = { id: string; title: string; questionIds: string[] };

export type Asked = Question & { trackTitle?: string };

export const QUIZ_PAGES: QuizPageInfo[] = [
  {
    slug: "before-doomsday",
    title: "Before Doomsday",
    seoTitle: "Marvel Quiz Before Avengers: Doomsday",
    seoDescription: "24 questions on the Avengers, X-Men, Fantastic Four and the multiverse. No spoilers for Avengers: Doomsday.",
    lede: "24 questions on the stories that lead to Doomsday. No spoilers for the movie.",
    kind: "readiness",
  },
  {
    slug: "infinity-saga",
    title: "The Infinity Saga",
    seoTitle: "Infinity Saga Quiz",
    seoDescription: "Test yourself on Iron Man through Avengers: Endgame, from the first team to the last snap.",
    lede: "Iron Man through Endgame.",
    pic: { art: "quiz-infinity-saga", alt: "Scarlet Witch, Valkyrie and Korg join the last battle in Avengers: Endgame" },
    kind: "pack",
    packId: "infinity-saga",
  },
  {
    slug: "heroes-and-villains",
    title: "Heroes and villains",
    seoTitle: "Marvel Heroes and Villains Quiz",
    seoDescription: "How well do you know Marvel's heroes, villains and rivals? Ten quick questions.",
    lede: "Names, powers and rivals.",
    pic: { art: "quiz-heroes-and-villains", alt: "Doctor Doom faces Thor's lightning in Avengers: Doomsday" },
    kind: "pack",
    packId: "heroes-and-villains",
  },
  {
    slug: "artifacts-and-locations",
    title: "Stones and places",
    seoTitle: "Infinity Stones and Marvel Places Quiz",
    seoDescription: "Where were the Infinity Stones hidden, and what held them? Ten questions on Marvel's famous objects and places.",
    lede: "The Infinity Stones, magic objects and famous places.",
    pic: { art: "quiz-artifacts", alt: "One of Shang-Chi's Ten Rings in Avengers: Doomsday" },
    kind: "pack",
    packId: "artifacts-and-locations",
  },
  {
    slug: "cosmic-and-spider-man",
    title: "Space and Spider-Man",
    seoTitle: "Spider-Man and Guardians of the Galaxy Quiz",
    seoDescription: "Ten questions on Spider-Man, the Guardians and Marvel's stories in space.",
    lede: "Spider-Man, the Guardians and life in space.",
    pic: { art: "quiz-guardians", alt: "The Guardians in Guardians of the Galaxy Vol. 3" },
    kind: "pack",
    packId: "cosmic-and-spider-man",
  },
  {
    slug: "multiverse",
    title: "The multiverse",
    seoTitle: "MCU Multiverse Quiz",
    seoDescription: "The TVA, timelines and crashing universes. Ten questions on how the multiverse works.",
    lede: "The TVA, timelines and other universes.",
    pic: { art: "quiz-multiverse", alt: "Deadpool watches other movies' worlds on screens at the TVA" },
    kind: "pack",
    packId: "multiverse",
  },
  {
    slug: "x-men",
    title: "X-Men",
    seoTitle: "X-Men Movie Quiz",
    seoDescription: "Ten questions on the X-Men films, from Professor X and Magneto to Wolverine.",
    lede: "The X-Men films.",
    pic: { art: "quiz-x-men", alt: "Cyclops fires a huge blast from his eyes in Avengers: Doomsday" },
    kind: "pack",
    packId: "x-men-legacy",
  },
  {
    slug: "fantastic-four",
    title: "Fantastic Four",
    seoTitle: "Fantastic Four Quiz",
    seoDescription: "Ten questions on Reed, Sue, Johnny and Ben, and the world of First Steps.",
    lede: "Reed, Sue, Johnny, Ben and their world.",
    pic: { art: "quiz-fantastic-four", alt: "The Fantastic Four in The Fantastic Four: First Steps" },
    kind: "pack",
    packId: "fantastic-four",
  },
  {
    slug: "new-avengers-and-wakanda",
    title: "New Avengers and Wakanda",
    seoTitle: "New Avengers and Wakanda Quiz",
    seoDescription: "Ten questions on Thunderbolts*, the New Avengers, Wakanda and Talokan.",
    lede: "Yelena's team, Shuri and Namor.",
    pic: { art: "quiz-wakanda", alt: "Shuri as Black Panther, with Ghost and Falcon, in Avengers: Doomsday" },
    kind: "pack",
    packId: "new-avengers-and-wakanda",
  },
  {
    slug: "doctor-doom",
    title: "Doctor Doom in the comics",
    seoTitle: "Doctor Doom Quiz",
    seoDescription: "How well do you know Doctor Doom from the comics? Ten questions on Latveria, his rivals and Secret Wars.",
    lede: "Latveria, old rivals and Secret Wars.",
    pic: { art: "quiz-doctor-doom", alt: "Doctor Doom with his arms crossed in the One World Under Doom comics" },
    kind: "pack",
    packId: "doctor-doom-comics",
    comics: true,
  },
  {
    slug: "doomsday-confirmed",
    title: "Who plays who?",
    seoTitle: "Avengers: Doomsday Cast Quiz",
    seoDescription: "Match the actor to the character. Ten quick questions on the cast of Avengers: Doomsday.",
    lede: "The actors in Doomsday.",
    pic: { art: "quiz-doomsday", alt: "M'Baku shakes hands with the Thing in Avengers: Doomsday" },
    kind: "pack",
    packId: "doomsday-confirmed",
  },
  {
    slug: "films-and-series",
    title: "Movies and shows",
    seoTitle: "MCU Movies and Series Quiz",
    seoDescription: "Which movie or show is it? Ten questions across the whole MCU.",
    lede: "Which movie or show is it?",
    pic: { art: "quiz-wonder-man", alt: "Simon Williams in Wonder Man" },
    kind: "pack",
    packId: "films-and-series",
  },
  {
    slug: "legacy-and-comics",
    title: "Marvel comics",
    seoTitle: "Marvel Comics Quiz",
    seoDescription: "Ten questions on the comics behind the movies.",
    lede: "The stories behind the movies.",
    pic: { art: "quiz-comics", alt: "A crowd of Marvel heroes in the Avengers comics" },
    kind: "pack",
    packId: "legacy-and-comics",
    comics: true,
  },
  {
    slug: "marvel-2026",
    title: "Marvel in 2026",
    seoTitle: "Marvel 2026 Quiz",
    seoDescription: "Ten questions on Wonder Man, Daredevil: Born Again, Spider-Man: Brand New Day and VisionQuest.",
    lede: "Wonder Man, Daredevil, Brand New Day and VisionQuest.",
    pic: { art: "quiz-spider-man-2026", alt: "Spider-Man leans off an army truck in Spider-Man: Brand New Day" },
    kind: "pack",
    packId: "marvel-2026",
  },
  {
    slug: "mcu",
    title: "A bit of everything",
    seoTitle: "MCU Trivia Quiz",
    seoDescription: "Ten mixed questions from across the MCU movies and shows.",
    lede: "Ten mixed questions.",
    pic: { art: "quiz-captain-america", alt: "Sam Wilson with the shield in Captain America: Brave New World" },
    kind: "mix",
  },
  {
    slug: "easy",
    title: "Easy",
    seoTitle: "Easy Marvel Quiz",
    seoDescription: "Ten easy Marvel questions. A good place to start for new fans.",
    lede: "Ten easy ones to warm up.",
    kind: "easy",
  },
  {
    slug: "hard",
    title: "Hard",
    seoTitle: "Hard Marvel Quiz",
    seoDescription: "Only for real fans. The hardest Marvel questions we have.",
    lede: "Only for real fans.",
    kind: "hard",
  },
  {
    slug: "daily",
    title: "Today's quiz",
    seoTitle: "Daily Marvel Quiz",
    seoDescription: "Five new Marvel questions every day, the same for everyone.",
    lede: "Five new questions every day, the same for everyone.",
    kind: "daily",
  },
  {
    slug: "challenges",
    title: "Puzzles",
    seoTitle: "Marvel Timeline and Matching Puzzles",
    seoDescription: "Put Marvel movies in order, match heroes to names, and guess the character from clues.",
    lede: "Put movies in order, match names and guess who.",
    kind: "challenges",
  },
  {
    slug: "review",
    title: "Missed questions",
    seoTitle: "Marvel Quiz: Try Your Missed Questions",
    seoDescription: "Another go at the Marvel questions you missed.",
    lede: "Have another go. Get one right and it goes away.",
    kind: "review",
  },
];

export type QuizLink = { href: string; title: string };

const HUB: QuizLink = { href: "/quizzes", title: "All quizzes" };

function pageLink(page: QuizPageInfo): QuizLink {
  return { href: `/quizzes/${page.slug}`, title: page.title };
}

/** Previous and next inside the list the visitor started, in the order the Quiz page shows them. */
export function quizNeighbors(href: string): { prev: QuizLink; next: QuizLink } {
  const sets = QUIZ_PAGES.filter((page) => page.kind === "pack" || page.kind === "mix").map(pageLink);
  const ways = QUIZ_PAGES.filter((page) => page.kind !== "pack" && page.kind !== "mix").map(pageLink);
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
    case "readiness":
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

