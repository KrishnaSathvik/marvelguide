import type { Asked, Question, TrackSlice, WatchRec } from "./bank";

/**
 * The main quiz: what to remember from Doomsday before Secret Wars.
 * Every answer comes from a page on this site, so keep the two in step.
 */
type Row = { track: string; q: string; options: [string, string, string, string]; answer: 0 | 1 | 2 | 3; why: string };

const TRACKS: Record<string, { title: string; rec: { title: string; href: string; why: string } }> = {
  ending: {
    title: "The ending",
    rec: { title: "The ending explained", href: "/doomsday/explained", why: "The whole ending in eight short parts." },
  },
  people: {
    title: "Who's left",
    rec: { title: "Who's left", href: "/doomsday/fates", why: "Everyone who lived, died or was taken." },
  },
  doom: {
    title: "Doctor Doom",
    rec: { title: "Why Doom did it", href: "/guide/doom", why: "His family, his plan, and his grudge against Steve." },
  },
  next: {
    title: "What comes next",
    rec: { title: "Secret Wars", href: "/secret-wars", why: "What we know about the next movie, and the comics behind it." },
  },
};

const ROWS: Row[] = [
  { track: "ending", q: "What happens to the last two Earths?", options: ["They drift apart", "They collide", "Reed saves both", "The TVA hides them"], answer: 1, why: "The heroes can't hold them apart, and they crash into each other." },
  { track: "ending", q: "What do fans call the planet Doom creates?", options: ["Latveria", "Titan", "Battleworld", "Asgard"], answer: 2, why: "It's the name from the comics. The movie never says it." },
  { track: "ending", q: "Whose life does Doom use to create his world?", options: ["James Rogers", "Franklin Richards", "Love", "Cassie Lang"], answer: 0, why: "Steve offers himself, but Doom takes his son, James." },
  { track: "ending", q: "Who climbs out of the pod during the credits?", options: ["Kang", "Nick Fury", "Another Tony Stark", "Vision"], answer: 2, why: "The pod says Stark Solutions. He isn't the Tony who died in Endgame." },
  { track: "people", q: "Who pulls off Doom's mask, and dies for it?", options: ["Steve Rogers", "Thor", "Magneto", "Sam Wilson"], answer: 1, why: "Thor sees Tony Stark's face, freezes for a moment, and Doom kills him." },
  { track: "people", q: "How does Scott Lang die?", options: ["Destroying a cannon from the inside", "Fighting Doom", "Saving Loki", "In the TVA"], answer: 0, why: "He shrinks into the cannon to shut it down, after saying goodbye to Cassie." },
  { track: "people", q: "Who is shown remembering the old worlds?", options: ["Reed Richards", "Sue Storm", "Johnny Storm", "Steve Rogers"], answer: 3, why: "Everyone around Doom has changed memories. Steve does not." },
  { track: "people", q: "What does Reed do on the new world?", options: ["Leads a rebellion", "Preaches for Doom", "Hides with Steve", "Builds a time machine"], answer: 1, why: "In white robes, he tells people that Doom saved them." },
  { track: "doom", q: "Why does Doom blame Steve?", options: ["Steve stole his armor", "Steve destroyed Latveria", "His family died when Steve arrived on Earth-828", "Steve killed Kang"], answer: 2, why: "A shock hit Doom's lab at that moment and killed his wife and son." },
  { track: "doom", q: "Whose face is under the mask?", options: ["Tony Stark's", "Reed Richards'", "Steve Rogers'", "No one's"], answer: 0, why: "Marvel says he is Victor von Doom, not another Tony. The movie doesn't explain the face." },
  { track: "doom", q: "What is missing when Steve and Thor find Loki?", options: ["The Tesseract", "The World Heart", "The Time Stone", "Mjolnir"], answer: 1, why: "It held the branches of the multiverse together. Doom ends up using it." },
  { track: "doom", q: "Who does Doom say gave him the most trouble?", options: ["Doctor Strange", "Hulk", "Wanda", "Captain Marvel"], answer: 2, why: "He says it to Sue, while Wanda is his prisoner." },
  { track: "next", q: "When does Avengers: Secret Wars come out?", options: ["May 1, 2027", "July 2, 2027", "December 17, 2027", "May 5, 2028"], answer: 2, why: "December 17, 2027, a year after Doomsday." },
  { track: "next", q: "What title does the last card give Doom?", options: ["King Doom", "God Emperor Doom", "Doom Supreme", "Doom the Conqueror"], answer: 1, why: "It says God Emperor Doom will return in Avengers: Secret Wars." },
  { track: "next", q: "Which comic do the movies borrow the most from?", options: ["Civil War (2006)", "House of M (2005)", "Secret Invasion (2008)", "Secret Wars (2015)"], answer: 3, why: "In it, Doom rules a planet built from the pieces of dead worlds." },
];

export const SECRET_WARS_QUESTIONS: Question[] = ROWS.map((row, i) => ({
  id: `secret-wars-${String(i + 1).padStart(2, "0")}`,
  type: "single_select",
  pack: "secret-wars",
  continuity: "MCU",
  difficulty: "medium",
  question: row.q,
  options: row.options.map((text, n) => ({ id: "ABCD"[n], text })),
  correctOptionId: "ABCD"[row.answer],
  explanation: row.why,
  sourceTitle: "Avengers: Doomsday",
  spoilerPolicy: "released-story",
  doomsdayReadinessTrack: row.track,
}));

export function secretWarsSet(): { questions: Asked[]; tracks: TrackSlice[]; recommendations: WatchRec[] } {
  const ids = Object.keys(TRACKS);
  return {
    questions: SECRET_WARS_QUESTIONS.map((q) => ({ ...q, trackTitle: TRACKS[q.doomsdayReadinessTrack ?? ""]?.title })),
    tracks: ids.map((id) => ({
      id,
      title: TRACKS[id].title,
      questionIds: SECRET_WARS_QUESTIONS.filter((q) => q.doomsdayReadinessTrack === id).map((q) => q.id),
    })),
    recommendations: ids.map((id) => ({ ...TRACKS[id].rec, trackId: id })),
  };
}

export type SecretWarsPrediction = { id: string; question: string; options: ["Yes", "No"] };

/** Guesses about the next movie. Nobody knows the answers, so none of these is scored. */
export const SECRET_WARS_PREDICTIONS: SecretWarsPrediction[] = [
  ["sw-doom-dies", "Will Doom die at the end?"],
  ["sw-steve-leads", "Will Steve be the one who starts the fight against Doom?"],
  ["sw-tony-face", "Will we find out why Doom has Tony Stark's face?"],
  ["sw-tony-vs-doom", "Will the new Tony Stark fight Doom?"],
  ["sw-thor-back", "Will we see Thor again?"],
  ["sw-loki-back", "Will we see Loki again?"],
  ["sw-three-peters", "Will all three Peter Parkers be in it?"],
  ["sw-battleworld", "Will anyone say the name Battleworld?"],
].map(([id, question]) => ({ id, question, options: ["Yes", "No"] }));
