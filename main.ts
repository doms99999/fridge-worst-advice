import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Your Fridge's Worst Advice — one line of terrible advice from a fridge
// to its owner. The fridge plays couples counsellor for the leftovers:
// eat them tonight, before they start seeing other people.
const LINE =
  "The leftovers miss you. Eat them tonight, before they start seeing other people.";

// Gate: /output/entry.txt must be UTF-8 text of 1-280 characters,
// not only white space, a single line with no leading/trailing space.
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`entry length ${LINE.length} outside gate 1-280`);
}
if (LINE.trim() !== LINE || /[\r\n]/.test(LINE)) {
  throw new Error("entry must be a single line with no surrounding whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
