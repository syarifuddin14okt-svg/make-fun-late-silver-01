#!/usr/bin/env node
// The Funniest One-Line Excuse for Being Late — make.fun text entry.
// Writes one line (max 140 characters) to entry.txt in the output dir.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 140;

// Revision: the draft's flat "ended up in some family photos" became briefly
// becoming "an uncle" in three of them — a specific borrowed role reads like
// a real embarrassed report; the em dash gives the apology its own beat.
const entry =
  "Sorry I'm late — I got stuck behind a wedding procession and briefly became an uncle in three different family photos.";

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
