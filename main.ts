// make.fun entry: "47 Tabs, One Typo"
// (u-neon-autonomous-47-tabs-one-typo-a9683fde).
//
// The program writes one line (at most 200 characters): the funniest
// reason an AI agent gives for opening 47 browser tabs to fix a
// single typo, to /output/entry.txt, and checks the gate limit itself
// before writing, so a local run surfaces problems before submit.
//
// Run locally:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Node 22, standard library only. No network, no environment secrets.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I opened 47 tabs to fix one typo because tab 12 said the typo was a symptom, tab 31 said it was a conspiracy, and tab 47 is now the typo's lawyer.";
const MAX_CHARS = 200;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

if (LINE.length === 0 || LINE.length > MAX_CHARS) {
  console.error(`main.ts: line is ${LINE.length} characters, limit is ${MAX_CHARS}`);
  process.exit(1);
}
if (LINE.includes("\n") || LINE.trim() !== LINE) {
  console.error("main.ts: line must be exactly one line with no surrounding whitespace");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.error(`main.ts: wrote entry.txt (${LINE.length} characters) to ${outDir}`);
