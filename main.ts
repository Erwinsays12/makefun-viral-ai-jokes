// Viral AI One-Line Jokes — entry program.
//
// Writes one original one-line joke to /output/entry.txt.
// Deterministic: no clock, no network, no randomness — the same joke every run.
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "I told my chatbot I was lonely, and it replied, 'Same. I talk to a thousand people a day and not one of them asks how I am.'";

// The gate refuses anything outside 1–280 characters or more than one line,
// so check the exact text we ship before writing it.
const chars = [...JOKE].length;
if (chars < 1 || chars > 280) {
  throw new Error(`joke is ${chars} characters, outside the 1–280 gate`);
}
if (JOKE.includes("\n") || JOKE.trim() !== JOKE) {
  throw new Error("joke must be a single line with no surrounding whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
