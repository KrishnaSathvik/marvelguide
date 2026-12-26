import assert from "node:assert/strict";
import test from "node:test";
import { DEFAULT_PREFS, type SpoilerPrefs } from "../spoiler-prefs.ts";
import { searchSite } from "./retrieve.ts";

const comicsOpen: SpoilerPrefs = { doomsday: false, comics: false, chosen: true };

function titles(query: string, prefs: SpoilerPrefs = DEFAULT_PREFS) {
  return searchSite(query, 6, prefs).map((doc) => `${doc.title} ${doc.href} ${doc.text}`).join("\n");
}

function hits(query: string, prefs: SpoilerPrefs = DEFAULT_PREFS) {
  return searchSite(query, 6, prefs);
}

test("Is Doomsday out? retrieves the site's release answer", () => {
  const docs = hits("Is Doomsday out?");
  assert.equal(docs[0]?.title, "Is Avengers: Doomsday out yet?");
  assert.equal(docs[0]?.href, "/doomsday/reviews");
  assert.match(titles("Is Doomsday out?"), /It is out|The movie is out|in theaters/i);
});

test("length, age rating and Disney+ questions still have an answer", () => {
  assert.match(titles("How long is Avengers: Doomsday?"), /2 hours and 30 minutes/);
  assert.match(titles("Is Doomsday okay for kids?"), /PG-13/);
  assert.match(titles("When will Doomsday be on Disney+?"), /hasn't given a date/);
});

test("Where are the Avengers now? retrieves the fate answers", () => {
  const docs = hits("Where are the Avengers now?");
  assert.equal(docs[0]?.title, "Where are the Avengers now?");
});

test("the Secret Wars film entry names only confirmed cast", () => {
  assert.doesNotMatch(titles("Who is in the Avengers: Secret Wars cast?"), /Pascal|Kirby/);
});

test("What happened in Doomsday? retrieves explained chapters", () => {
  const docs = hits("What happened in Doomsday?");
  assert.ok(docs.some((doc) => doc.path === "/doomsday/explained" && !/credits/i.test(doc.title)));
  assert.equal(/credits/i.test(docs[0]?.title ?? ""), false);
});

test("Explain the ending retrieves the ending writeup", () => {
  const docs = hits("Explain the ending.");
  assert.ok(docs.some((doc) => doc.href === "/doomsday/explained#new-world"));
  assert.match(titles("Explain the ending."), /Doom wins|world Doom makes|cliffhanger|new world/i);
});

test("Why did Doom kill Steve's son? retrieves the sacrifice", () => {
  const text = titles("Why did Doom kill Steve's son?");
  assert.match(text, /James|pure soul|sacrifice/i);
});

test("Who survived? retrieves fate cards", () => {
  assert.ok(hits("Who survived?").some((doc) => doc.path === "/doomsday/fates"));
});

test("What happened to Loki? retrieves Loki's fate", () => {
  const text = titles("What happened to Loki?");
  assert.match(text, /Loki/i);
  assert.ok(hits("What happened to Loki?").some((doc) => doc.href.includes("fate-loki") || /Loki/.test(doc.title)));
});

test("Why does Doom look like Tony Stark? retrieves the unanswered face", () => {
  const text = titles("Why does Doom look like Tony Stark?");
  assert.match(text, /Tony Stark|Victor von Doom|faces match/i);
});

test("Explain the credits scenes retrieves the full credits writeup", () => {
  const docs = hits("Explain the credits scenes.");
  assert.ok(docs.some((doc) => doc.href.includes("/doomsday/explained#")));
  assert.match(titles("Explain the credits scenes."), /Stark Solutions|Patrick Stewart|Red Hulk/i);
});

test("What is Battleworld? retrieves the movie's one-planet ending", () => {
  const text = titles("What is Battleworld?");
  assert.match(text, /Battleworld|one planet|Avalon|Savage Land/i);
});

test("comic questions stay covered while comics are hidden", () => {
  const docs = hits("What happens in the Secret Wars comics?");
  assert.equal(docs.some((doc) => doc.spoiler === "comics"), false);
  assert.equal(/Molecule Man takes the power|Reed heals Doom/.test(titles("What happens in the Secret Wars comics?")), false);
});

test("What happens in the Secret Wars comics? retrieves comic chapters once they are open", () => {
  const docs = hits("What happens in the Secret Wars comics?", comicsOpen);
  assert.ok(docs.some((doc) => doc.spoiler === "comics" || doc.path === "/secret-wars"));
  assert.match(titles("What happens in the Secret Wars comics?", comicsOpen), /Beyonder|incursion|God Emperor|Battleworld/i);
});

test("Who is Molecule Man? stays covered while comics are hidden", () => {
  const docs = hits("Who is Molecule Man?");
  assert.equal(docs.some((doc) => /Wonder Man|Iron Man/i.test(doc.title)), false);
  assert.equal(docs.some((doc) => doc.spoiler === "comics"), false);
});

test("Who is Molecule Man? retrieves the comic chapter when comics are open", () => {
  assert.match(titles("Who is Molecule Man?", comicsOpen), /Molecule Man/i);
  assert.ok(hits("Who is Molecule Man?", comicsOpen).some((doc) => doc.spoiler === "comics"));
});

test("differences between Doomsday and Secret Wars retrieve the comparison", () => {
  const docs = hits("What are the differences between Doomsday and Secret Wars?", comicsOpen);
  assert.ok(docs.some((doc) => doc.target === "compare"));
  assert.match(titles("What are the differences between Doomsday and Secret Wars?", comicsOpen), /Reed|Steve|Molecule Man|World Heart/i);
});

test("What should I watch before Secret Wars? retrieves the watch guidance", () => {
  const docs = hits("What should I watch before Secret Wars?");
  assert.ok(docs.some((doc) => doc.path === "/guide/watch"));
  assert.match(titles("What should I watch before Secret Wars?"), /watch|Weekend|Disney\+|Endgame/i);
});
