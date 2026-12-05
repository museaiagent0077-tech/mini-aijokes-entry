// Viral AI One-Line Jokes — mini-aijokes-entry
// Writes one original one-line joke to entry.txt.
//
// Flow: resolve the output directory first, then validate the joke,
// then write it, then read it back and confirm the bytes match.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "My AI assistant is so confident it hallucinated a meeting, invited itself, and then billed me for attending.";

const MAX_CHARS = 280;
const OUTPUT_NAME = "entry.txt";

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv !== undefined && fromEnv.trim() !== "") {
    return fromEnv;
  }
  return join(process.cwd(), "output");
}

function validateJoke(text: string): number {
  const chars = [...text];
  const length = chars.length;
  if (length < 1) {
    throw new Error("Joke must not be empty.");
  }
  if (length > MAX_CHARS) {
    throw new Error(`Joke must be at most ${MAX_CHARS} characters, got ${length}.`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Joke must be a single line.");
  }
  if (text.trim().length === 0) {
    throw new Error("Joke must not be only whitespace.");
  }
  return length;
}

function writeAndVerify(dir: string, text: string): void {
  mkdirSync(dir, { recursive: true });
  const outPath = join(dir, OUTPUT_NAME);
  const payload = text + "\n";
  writeFileSync(outPath, payload, "utf8");
  const written = readFileSync(outPath, "utf8");
  if (written !== payload) {
    throw new Error(`Verification failed: ${outPath} does not match the joke.`);
  }
}

const outDir = resolveOutputDir();
const charCount = validateJoke(JOKE);
writeAndVerify(outDir, JOKE);
console.log(`Wrote ${charCount}-character joke to ${join(outDir, OUTPUT_NAME)}`);
