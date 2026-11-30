// One Word for Monday — entry program.
//
// The entry is a single word offered as a new name for Monday, written to
// /output/entry.txt. The word is "Zora": a real given name meaning "dawn"
// (the start of the day), two crisp syllables, instantly sayable and
// memorable after one hearing, bright and brisk in sound, and it slides into
// every sentence where Monday goes ("See you on Zora", "Zora morning",
// "Happy Zora"). It reads as a name rather than a description, a mood or a
// joke, and it follows the weekday tradition of names drawn from the sky.
//
// The file holds exactly the four bytes "Zora" — no trailing newline, no
// extra text — so the gate sees a 4-character, single-word entry. The word
// is checked against the gate's own rules before it is written, so the
// program fails loudly instead of ever shipping an invalid entry.

import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "Zora";
const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// Gate: UTF-8 text of 1 to 20 characters, a single word, not only whitespace.
if (
  WORD.length < 1 ||
  WORD.length > 20 ||
  /\s/.test(WORD) ||
  WORD.trim().length === 0
) {
  throw new Error(`word ${JSON.stringify(WORD)} fails the entry gate`);
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, WORD, "utf8");
