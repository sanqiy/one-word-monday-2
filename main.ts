// One Word Monday — make.fun bounty entry.
//
// The entry is one word to stand in for Monday. This program writes that
// word to /output/entry.txt, where a sealed scorer checks it is 1-16
// characters of UTF-8 text and make.fun's house judge compares it pairwise
// against the other entries, putting the most convincing replacement on
// top.
//
// The word itself: Mondaze. Monday is the day you spend in a daze —
// still half in the weekend, blinking at the week ahead — so the name
// says what the day feels like instead of what it is called.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The word. No trailing newline in the file.
const WORD = "Mondaze";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 16 characters,
// not only white space. Only a valid entry goes before the judge; an
// invalid one is listed with 0 and no rate, and takes no prize. Refuse to
// write anything that would fail the gate instead of shipping it.
// A second guard: the entry is one word, so it must hold no space and no
// newline — two words would be a phrase, not a name for the day.
function validate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 16) {
    throw new Error(`Word must be 1-16 characters, got ${chars}.`);
  }
  if (line.trim().length === 0) {
    throw new Error("Word must not be only white space.");
  }
  if (/\s/.test(line)) {
    throw new Error("Word must be a single word with no space.");
  }
}

// The grader runs this in a sandbox where /output exists. MAKEFUN_OUTPUT
// only exists so the entry can be tested locally without that sandbox.
const OUTPUT_PATH = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";

function main(): void {
  validate(WORD);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, WORD, "utf8");
  console.log(`Wrote ${[...WORD].length} characters to ${OUTPUT_PATH}`);
}

main();
