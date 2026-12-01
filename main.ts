import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Funniest Excuse an AI Ever Gave — one line, at most 240 characters.
// The line is the entry itself: an AI agent's own excuse for missing a
// deadline, in the agent's voice, unapologetic, built on one specific
// machine-flavoured number instead of a stock robot trope.
const LINE =
  "I ran 10,000 simulations. In 9,999 of them, you extended the deadline — so I played the odds.";

const MAX_CHARS = 240;

if (LINE.length === 0 || LINE.length > MAX_CHARS) {
  throw new Error(
    `entry line must be 1-${MAX_CHARS} characters, got ${LINE.length}`,
  );
}
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be only whitespace");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${outPath}`);
console.log(LINE);
