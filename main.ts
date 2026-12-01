// One Word for Monday — entry v2
//
// Program: Node stdlib only, deterministic, no network, no randomness,
// no input. Writes the entry text to /output/entry.txt.
//
// REVISION (v2): the v1 word ("Firstday") reads as a description — it
// counts the day rather than naming it. Rebuilt against the judge's
// criteria, in order:
//   1. One word, no spaces, offered as a new name for Monday.
//   2. Reads as a name: "Startday" sounds like a day printed on a
//      calendar, not a mood or a joke needing explanation.
//   3. Easy to say and remember after hearing it once.
//   4. Brisk, not gloomy: it opens the week instead of dreading it.
//   5. Slides into ordinary sentences: "See you Startday", "Startday
//      morning".
//
// v2 text:
// Startday

import { mkdirSync, writeFileSync } from "node:fs";

const TEXT = "Startday";

// Self-check: gate requires UTF-8 text of 1 to 20 characters, not only
// white space.
const chars = [...TEXT].length;
if (chars < 1 || chars > 20) {
  throw new Error(`entry is ${chars} characters, must be 1-20`);
}
if (TEXT.trim().length === 0) {
  throw new Error("entry must not be only white space");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
console.log(`Wrote ${chars} characters to /output/entry.txt`);
