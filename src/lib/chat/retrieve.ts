/**
 * Watcher site retrieval. Reads the same search index the pages feed, then ranks it for a question.
 * No embeddings: stemming, synonyms, and a few intents are enough for this corpus.
 */
import { ANSWERS, NEWS, newsDate } from "@/content";
import { SEARCH_INDEX, type SearchItem } from "@/lib/search-index";
import { DEFAULT_PREFS, hides, type SpoilerPrefs } from "@/lib/spoiler-prefs";

export type SiteDoc = SearchItem & { href: string };

const STOP = new Set(
  "a an the and or of to in on at for is are was were be been it its this that these those what who whom which why how when where do does did i you he she they we me my your his her their our with from by as about into than then so not no can could would should will just there here between before after".split(
    " ",
  ),
);

const SYNONYMS: Record<string, string[]> = {
  doomsday: ["avengers-doomsday", "film", "movie"],
  out: ["released", "theaters", "opened"],
  released: ["out", "theaters"],
  happened: ["plot", "recap", "explained", "ending"],
  ending: ["end", "finale", "cliffhanger"],
  explain: ["explained", "recap", "plot"],
  survived: ["alive", "fates", "lived"],
  survive: ["alive", "fates"],
  died: ["death", "deaths", "killed"],
  death: ["died", "deaths", "killed"],
  credits: ["credit", "post-credits", "dedication", "stark"],
  battleworld: ["planet", "world", "god-emperor"],
  comics: ["comic", "1984", "2015", "hickman"],
  comic: ["comics", "1984", "2015"],
  molecule: ["molecule-man", "owen", "reece"],
  differences: ["compare", "comic", "movie"],
  difference: ["compare", "comic", "movie"],
  loki: ["loki"],
  tony: ["stark", "variant"],
  stark: ["tony", "variant"],
  watch: ["watch-list", "weekend"],
  secret: ["secret-wars"],
  wars: ["secret-wars"],
  james: ["son", "sacrifice"],
  son: ["james", "sacrifice"],
};

type Intent = "release" | "recap" | "ending" | "deaths" | "credits" | "comics" | "watch" | "news" | "compare";

const INTENT: { id: Intent; test: RegExp }[] = [
  { id: "release", test: /\b(out|released|release date|in theaters|come out|when does)\b/i },
  { id: "credits", test: /\b(credits?|post-credits|after credits|dedication|infinity vision)\b/i },
  { id: "ending", test: /\b(ending|ends|finale|cliffhanger|how does .+ end)\b/i },
  { id: "deaths", test: /\b(die[sd]?|death|deaths|killed|survived|survive|alive|who's left|who is left|what happened to|where (is|are) .+ now)\b/i },
  { id: "comics", test: /\b(comic|comics|1984|2015|molecule man|battleworld|hickman|beyonder)\b/i },
  { id: "watch", test: /\b(what should i watch|watch before|watch list|weekend sprint)\b/i },
  { id: "recap", test: /\b(what happened|recap|plot|story of|explain doomsday|explained)\b/i },
  { id: "news", test: /\b(news|latest|recent|this week|box office|runtime|tomatometer)\b/i },
  { id: "compare", test: /\b(difference|differences|compared|versus|vs\.?)\b/i },
];

const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[\u2019']/g, "");

export function stem(word: string): string {
  if (word.length <= 4) return word;
  if (word.endsWith("ying")) return word;
  if (word.endsWith("ies")) return word.slice(0, -3) + "y";
  if (word.endsWith("ing") && word.length > 6) return word.slice(0, -3);
  if (word.endsWith("ed") && word.length > 5) return word.slice(0, -2);
  if (word.endsWith("es") && word.length > 5) return word.slice(0, -2);
  if (word.endsWith("s") && !word.endsWith("ss") && word.length > 5) return word.slice(0, -1);
  return word;
}

const rawTokens = (s: string) =>
  norm(s)
    .match(/[a-z0-9]+(?:-[a-z0-9]+)*/g)
    ?.filter((t) => t.length > 1 && !STOP.has(t)) ?? [];

const tokens = (s: string) => rawTokens(s).map(stem);

function expand(words: string[]): string[] {
  const out = new Set(words.map(stem));
  for (const word of words) {
    for (const extra of SYNONYMS[word] ?? SYNONYMS[stem(word)] ?? []) out.add(stem(extra));
  }
  return [...out];
}

function intents(query: string): Set<Intent> {
  return new Set(INTENT.filter((item) => item.test.test(query)).map((item) => item.id));
}

const NEWS_DOCS: SiteDoc[] = NEWS.map((n) => ({
  type: n.tag === "Rumor" ? "Rumor" : "News",
  title: `${n.title} [${n.tag}]`,
  text: [newsDate(n), ...n.body, ...(n.spoiler ?? []).map((p) => `(spoiler) ${p}`)].filter(Boolean).join(" "),
  path: "/news",
  target: n.id,
  icon: "zap",
  href: `/news#${n.id}`,
  spoiler: n.spoiler ? "doomsday" : undefined,
}));

/** Common questions, answered. They aren't in the site's own search, only here. */
const ANSWER_DOCS: SiteDoc[] = ANSWERS.map((a) => {
  const [path, target] = a.href.split("#");
  return { type: "Answer", title: a.q, text: a.a, path, target, icon: "circle-help", href: a.href, spoiler: a.sp ? "doomsday" : undefined };
});

const DOCS: SiteDoc[] = [
  ...SEARCH_INDEX.filter((it) => it.type !== "News").map((it) => ({
    ...it,
    href: it.target ? `${it.path}#${it.target}` : it.path,
  })),
  ...ANSWER_DOCS,
  ...NEWS_DOCS,
];

export const isNewsQuestion = (q: string) => intents(q).has("news");
export const newsDocs = () => NEWS_DOCS;

type Rank = "established" | "report" | "speculation";

function rankOf(doc: SiteDoc): Rank {
  const title = doc.title.toLowerCase();
  if (/\b(rumor|theory|not true)\b/.test(title) || doc.type === "Rumor") return "speculation";
  if (title.includes("[report]")) return "report";
  return "established";
}

function continuity(doc: SiteDoc): "comics" | "mcu" {
  if (doc.spoiler === "comics" || doc.target === "compare" || doc.target === "1984" || doc.target === "incursions") return "comics";
  return "mcu";
}

const TOK = DOCS.map((d) => ({ title: tokens(d.title), body: tokens(`${d.title} ${d.text}`) }));
const N = DOCS.length;
const AVG = TOK.reduce((a, t) => a + t.body.length, 0) / Math.max(N, 1);
const DF = new Map<string, number>();
for (const t of TOK) for (const w of new Set(t.body)) DF.set(w, (DF.get(w) ?? 0) + 1);

function bm25(i: number, q: string[]): number {
  const { title, body } = TOK[i];
  const k1 = 1.2;
  const b = 0.75;
  let s = 0;
  for (const w of q) {
    const df = DF.get(w);
    if (!df) continue;
    const idf = Math.log(1 + (N - df + 0.5) / (df + 0.5));
    const tf = body.filter((x) => x === w).length;
    s += (idf * tf * (k1 + 1)) / (tf + k1 * (1 - b + (b * body.length) / AVG));
    if (title.includes(w)) s += idf * 1.4;
  }
  return s;
}

const WEAK = new Set(["man", "movie", "film", "scene", "story"]);

function creditsDoc(doc: SiteDoc) {
  return /credits/i.test(doc.title) || ["credits", "dedication", "stark", "vision"].includes(doc.target ?? "");
}

function boost(doc: SiteDoc, asked: Set<Intent>, query: string): number {
  let extra = 0;
  const rank = rankOf(doc);
  const lane = continuity(doc);
  const comicsAsk = asked.has("comics") || asked.has("compare") || /\b(comic|comics|molecule|1984|2015)\b/i.test(query);
  if (asked.has("release") && (doc.type === "Answer" || doc.type === "Film" || doc.path === "/guide/story")) extra += 4;
  if (asked.has("release") && doc.type === "Answer" && /come out|in theaters|it is out/i.test(`${doc.title} ${doc.text}`)) extra += 10;
  if (asked.has("release") && doc.path === "/news") extra -= 5;
  if (asked.has("recap") && doc.path === "/doomsday/explained" && !creditsDoc(doc)) extra += 8;
  if (asked.has("recap") && creditsDoc(doc) && !asked.has("credits")) extra -= 5;
  if (asked.has("ending") && (doc.target === "new-world" || doc.target === "setup" || doc.target === "ending" || doc.path === "/secret-wars")) extra += 8;
  if (asked.has("ending") && (doc.path === "/doomsday/explained" || doc.type === "Answer")) extra += 4;
  if (asked.has("deaths") && doc.path === "/doomsday/fates") extra += 7;
  if (asked.has("credits") && creditsDoc(doc)) extra += 8;
  if (asked.has("watch") && (doc.type === "Watch list" || doc.path === "/guide/watch")) extra += 8;
  if (asked.has("watch") && doc.type === "Answer") extra += 3;
  if (asked.has("compare") && (doc.target === "compare" || doc.path === "/secret-wars")) extra += 10;
  if (comicsAsk && lane === "comics") extra += 8;
  if (!comicsAsk && lane === "comics") extra -= 3;
  if (asked.has("recap") || asked.has("ending") || asked.has("deaths") || asked.has("release")) {
    if (rank === "speculation") extra -= 6;
    if (doc.path === "/news" && rank !== "established") extra -= 2;
  }
  if (doc.path === "/doomsday/explained" || doc.path === "/doomsday/fates" || doc.path === "/secret-wars" || doc.type === "Answer") extra += 1.5;
  return extra;
}

function mentions(i: number, words: string[]) {
  const bag = new Set(TOK[i].body);
  return words.some((w) => bag.has(w));
}

function allowed(d: { spoiler?: SearchItem["spoiler"] }, prefs: SpoilerPrefs) {
  return !d.spoiler || !hides(prefs, d.spoiler);
}

/** Top site entries for a query. Hidden spoiler kinds are left out. */
export function searchSite(query: string, limit = 6, prefs: SpoilerPrefs = DEFAULT_PREFS): SiteDoc[] {
  const original = rawTokens(query);
  const q = expand(original);
  if (!q.length) return [];
  const asked = intents(query);
  const allowedIdx = DOCS.map((d, i) => (allowed(d, prefs) ? i : -1)).filter((i) => i >= 0);
  const allowedDf = (word: string) => allowedIdx.filter((i) => TOK[i].body.includes(word)).length;
  const distinctive = original.filter((t) => {
    const s = stem(t);
    return !WEAK.has(s) && allowedDf(s) > 0 && allowedDf(s) <= Math.max(12, N * 0.08);
  });
  const unknown = original.filter((t) => !WEAK.has(stem(t)) && allowedDf(stem(t)) === 0);
  const unknownHits = expand(unknown).filter((t) => allowedDf(t) > 0);
  return DOCS.map((d, i) => [bm25(i, q) + boost(d, asked, query), d, i] as const)
    .filter(([s, d, i]) => {
      if (!(s > 0 && allowed(d, prefs))) return false;
      // The ending chapters answer "explain the ending" even when they never use that word.
      if (asked.has("ending") && !asked.has("comics") && d.path === "/doomsday/explained" && ["ending", "new-world", "setup"].includes(d.target ?? "")) return true;
      if (unknown.length && !distinctive.length && !unknownHits.length) return false;
      if (distinctive.length) return mentions(i, expand(distinctive));
      if (unknownHits.length) return mentions(i, unknownHits);
      return true;
    })
    .sort((a, b) => b[0] - a[0])
    .slice(0, limit)
    .map(([, d]) => d);
}

/** Entries on the page the visitor is looking at (for "explain this"). */
export function pageDocs(path: string, hash?: string, limit = 8, prefs: SpoilerPrefs = DEFAULT_PREFS): SiteDoc[] {
  const target = hash?.replace(/^#/, "");
  const onPage = DOCS.filter((d) => d.path === path && allowed(d, prefs));
  const exact = target ? onPage.filter((d) => d.target === target) : [];
  return [...exact, ...onPage.filter((d) => !exact.includes(d))].slice(0, limit);
}

export function formatDocs(docs: SiteDoc[], maxChars = 1200): string {
  return docs
    .map((d) => `- [${d.title}](${d.href}) (${d.type}): ${d.text.length > maxChars ? d.text.slice(0, maxChars) + "…" : d.text}`)
    .join("\n");
}
