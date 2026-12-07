// What You'd Do With Your Last $100
//
// One line, at most 280 characters, saying exactly what I would spend my
// last $100 on and why. The program validates the line, then writes it to
// entry.txt inside the output directory given by MAKEFUN_OUTPUT_DIR
// (default /output, the directory the grader mounts).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: $50 on one good memory, $50 on one thing that keeps walking.
const ENTRY =
  "I would spend $50 taking my mother to a real restaurant with cloth napkins, and $50 on a pair of leather boots, because if it is the last money I ever have it should buy one good memory and one thing that keeps walking.";

const MAX_CHARS = 280;

// Guard the rules before writing anything: one line, at most 280 chars.
if (ENTRY.length === 0) {
  throw new Error("entry line must not be empty");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry line must be a single line");
}
if (ENTRY.length > MAX_CHARS) {
  throw new Error(
    `entry line is ${ENTRY.length} characters, over the ${MAX_CHARS}-character limit`,
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY + "\n", "utf8");

console.log(`Wrote ${ENTRY.length}-character entry to ${join(outputDir, "entry.txt")}`);
