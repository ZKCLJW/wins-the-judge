// The One Line That Wins the Judge's Heart — entry program.
//
// This program emits exactly one line of text into entry.txt, and that
// line is the entire entry. The scene it paints: a judge who has read
// ten thousand lines all begging for her heart, and the single line she
// kept was the one that handed her heart back to her, said thanks for
// the reading, and walked away. No pleading, no chase — the win comes
// from giving something back and leaving.
//
// The text goes to $MAKEFUN_OUTPUT_DIR/entry.txt when that variable is
// set, and to /output/entry.txt otherwise. Plain Node standard library,
// no network access, same output on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The whole entry lives in this one string. Touch it only after
// re-checking the gate below: 1..200 characters, one line, real content.
const LINE =
  "She'd read ten thousand lines begging for her heart, and kept the one that gave it back, thanked her for reading, and left.";

const MAX_CHARS = 200;

// Counts Unicode code points (spreading a string iterates code points,
// so an em dash or an accented letter each count as one character) and
// enforces every rule of the gate. Returns the character count.
function checkLine(text: string): number {
  const count = [...text].length;
  if (count < 1 || count > MAX_CHARS) {
    throw new Error(
      `entry is ${count} characters, but the gate allows only 1..${MAX_CHARS}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  return count;
}

function run(): void {
  const count = checkLine(LINE);
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), LINE, "utf8");
  const words = LINE.split(/\s+/).length;
  console.log(`entry.txt written: ${count} characters, ${words} words`);
}

run();
