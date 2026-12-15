#!/usr/bin/env node
// The Funniest One-Line Excuse for Being Late — make.fun text entry.
// Writes one line (max 140 characters) to entry.txt in the output dir.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 140;

const entry =
  "Sorry I'm late, I was stuck behind a wedding procession and ended up in some family photos.";

if (entry.trim() !== entry || entry.length < 1 || entry.length > LIMIT) {
  throw new Error(`Entry must be trimmed and 1-${LIMIT} characters, got ${entry.length}`);
}
if (/[\r\n]/.test(entry)) {
  throw new Error("Entry must be a single line");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
console.log(`${entry} (${entry.length}/${LIMIT} chars)`);
