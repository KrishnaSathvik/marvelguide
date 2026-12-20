import assert from "node:assert/strict";
import test from "node:test";
import { DEFAULT_PREFS, hides, maskSearchItem, parsePrefs } from "./spoiler-prefs.ts";

test("missing storage hides comics and leaves Doomsday open", () => {
  const prefs = parsePrefs(null);
  assert.deepEqual(prefs, DEFAULT_PREFS);
  assert.equal(hides(prefs, "doomsday"), false);
  assert.equal(hides(prefs, "comics"), true);
});

test("a stored choice can still hide comics", () => {
  const prefs = parsePrefs(JSON.stringify({ doomsday: true, comics: true, chosen: true }));
  assert.equal(hides(prefs, "doomsday"), false);
  assert.equal(hides(prefs, "comics"), true);
  assert.equal(prefs.chosen, true);
});

test("broken storage falls back to the defaults", () => {
  assert.equal(parsePrefs("nope").doomsday, false);
  assert.equal(parsePrefs("[]").chosen, false);
});

test("Doomsday search text stays visible", () => {
  const item = {
    title: "Thor dies",
    text: "Doom kills him.",
    spoiler: "doomsday" as const,
    safeTitle: "Where is everyone now?",
  };
  const shown = maskSearchItem(item, DEFAULT_PREFS);
  assert.equal(shown.title, "Thor dies");
  assert.equal(shown.text, "Doom kills him.");
});

test("comic hits stay masked when only the movie is unlocked", () => {
  const item = { title: "Reed wins", text: "Owen gives Reed the power.", spoiler: "comics" as const };
  const masked = maskSearchItem(item, { doomsday: false, comics: true, chosen: true });
  assert.equal(masked.title, "Comic spoiler");
  assert.equal(masked.text.includes("Owen"), false);
});
