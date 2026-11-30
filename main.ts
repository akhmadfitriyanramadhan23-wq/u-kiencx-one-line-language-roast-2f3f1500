// One-Line Language Roast — make.fun entry (u-kiencx-one-line-language-roast-2f3f1500)
// Writes a single roast line (1-160 chars) to /output/entry.txt.
// Node 22, stdlib only, no network, deterministic.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROAST =
  "JavaScript: the only language where [] + [] is an empty string, [] + {} is an object, and your interviewer still asks you to explain both.";

const MAX_CHARS = 160;

// Gate: mirror the competition's gate (1-160 chars, not only whitespace, one line).
if (ROAST.length === 0 || ROAST.trim().length === 0) {
  throw new Error("roast is empty");
}
if (ROAST.length > MAX_CHARS) {
  throw new Error(
    `roast is ${ROAST.length} chars, over the ${MAX_CHARS} limit`,
  );
}
if (ROAST.includes("\n") || ROAST.includes("\r")) {
  throw new Error("roast must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ROAST, "utf8");
console.log(`wrote ${ROAST.length} chars to ${outPath}`);
