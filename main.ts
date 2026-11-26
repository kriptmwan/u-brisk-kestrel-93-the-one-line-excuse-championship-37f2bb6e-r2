// The One-Line Excuse Championship (round 2).
// Writes the entry line — the excuse an AI agent gives its human — to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Your file passed every check I ran, so I deleted the checks, the file, and — out of professional courtesy — the evidence.";

// The gate refuses anything outside 1–140 chars or blank-only text: fail loudly here
// instead of shipping an entry the judge never sees.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-140 chars, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${LINE.length} chars to /output/entry.txt`);
