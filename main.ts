// The One Line That Wins the Judge's Heart — entry program.
//
// Writes exactly one line to /output/entry.txt (or to the
// directory $MAKEFUN_OUTPUT_DIR names). Node standard library only,
// no network, and the same bytes on every run.
//
// The line turns the contest itself into the joke: ten thousand
// entries beg for the judge's heart, and the one she keeps is the
// one that stops begging — it hands the heart back, thanks her for
// reading, and leaves. One sentence, one image, payoff on the last
// word; text addressed to the judge is part of the game.
import * as fs from "node:fs";
import * as path from "node:path";

const LINE =
  "She'd read ten thousand lines begging for her heart, and kept the one that gave it back, thanked her for reading, and left.";

function checkGate(text: string): number {
  const chars = [...text].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`entry.txt must be 1..200 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry.txt must not be only whitespace");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry.txt must be a single line");
  }
  return chars;
}

const chars = checkGate(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote entry.txt (${chars} characters)`);
