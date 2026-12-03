// The One Line That Wins the Judge's Heart — entry program.
//
// Writes exactly one line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Node standard library only; offline; deterministic.
// The line is the whole entry: a reader who has scrolled past ten thousand
// pleading lines keeps the one that hands her heart back, thanks her, and
// leaves — economy, gratitude, and an exit instead of another plea.
//
// Judge brief, in short: one line weighed on freshness, economy of wording,
// payoff and instant clarity.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry text itself. Do not edit without re-checking the gate:
// 1..200 characters, a single line, not only whitespace.
const TEXT =
  "She'd read ten thousand lines begging for her heart, and kept the one that gave it back, thanked her for reading, and left.";

const LIMIT = 200;

function validate(text: string): number {
  const points = [...text].length;
  if (points < 1 || points > LIMIT) {
    throw new Error(`entry.txt must be 1..${LIMIT} characters, got ${points}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry.txt must not be only whitespace");
  }
  if (text !== text.trim()) {
    throw new Error("entry.txt must not have leading or trailing whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry.txt must be a single line");
  }
  return points;
}

function main(): void {
  const points = validate(TEXT);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
  console.log(`wrote entry.txt (${points} characters)`);
}

main();
