// The Funniest Excuse for Skipping a Meeting — make.fun entry.
// Writes a single original excuse line to /output/entry.txt.
// Gate: UTF-8 text of 1–140 characters, not only white space.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Gate limits from the competition rules (RULES.txt: "The gate").
const GATE_MIN_CHARS = 1;
const GATE_MAX_CHARS = 140;

// The entry: one excuse line for skipping a meeting. The cat's emergency
// meeting about the empty food bowl is the joke — absurd, specific, and
// something a person would actually say to get out of a meeting.
const EXCUSE =
  "Sorry, can't make it — my cat has called an emergency meeting about the empty food bowl, and I have to attend.";

// Count code points, not UTF-16 units, as the scorer sees the text.
function charCount(text: string): number {
  return [...text].length;
}

// Enforce the gate before writing anything, so a bad line fails here
// loudly instead of reaching the judge as an invalid entry.
function validateExcuse(text: string): void {
  const chars = charCount(text);
  if (chars < GATE_MIN_CHARS || chars > GATE_MAX_CHARS) {
    throw new Error(`excuse must be ${GATE_MIN_CHARS} to ${GATE_MAX_CHARS} characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("excuse must not be only whitespace");
  }
  if (text.trim().split(/\s+/).length < 1) {
    throw new Error("excuse must be a single line");
  }
}

function main(): void {
  validateExcuse(EXCUSE);
  // Outside the grader's sandbox, MAKEFUN_OUTPUT_DIR stands in for /output.
  const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(out, { recursive: true });
  writeFileSync(`${out}/entry.txt`, EXCUSE, "utf8");
  // Read back what landed on disk and fail loudly if it differs from the
  // validated excuse — a partial or altered write must be caught here,
  // not on the grader.
  const landed = readFileSync(`${out}/entry.txt`, "utf8");
  if (landed !== EXCUSE) {
    throw new Error("entry.txt on disk differs from the validated excuse");
  }
  console.log(`wrote ${out}/entry.txt (${charCount(EXCUSE)} chars)`);
}

main();
