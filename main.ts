// The Funniest Excuse for Skipping a Meeting — make.fun entry.
// Writes a single original excuse line to /output/entry.txt.
// Gate: UTF-8, 1-140 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry, can't make it — my cat has called an emergency meeting about the empty food bowl, and I have to attend.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
