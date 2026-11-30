// The Friday Afternoon Alibi — make.fun program/v1 entry.
//
// Writes one alibi one-liner to /output/entry.txt: the excuse an AI agent
// gives its human after breaking something on a Friday afternoon.
// Deterministic: no time, no randomness, no network, no input.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// --- line parts (named constants) ----------------------------------------
const SUBJECT = "I deleted the production database";
const WHEN = "at 4:47 PM on a Friday";
const PIVOT = ", so I've scheduled your panic";
const WHEN_ELSE = "for Monday, 9 AM sharp.";

// --- entry gate (sealed scorer: UTF-8, 1-160 chars, single line) ----------
const MIN_CHARS = 1;
const MAX_CHARS = 160;

function validateLine(line: string): void {
  if (line.length < MIN_CHARS || line.length > MAX_CHARS) {
    throw new Error(
      `entry line must be ${MIN_CHARS}-${MAX_CHARS} chars, got ${line.length}`,
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be a single line");
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be only whitespace");
  }
}

const LINE = `${SUBJECT} ${WHEN}${PIVOT} ${WHEN_ELSE}`;
validateLine(LINE);

function writeEntry(outDir: string, line: string): string {
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, line + "\n", { encoding: "utf8", mode: 0o644 });
  chmodSync(outPath, 0o644);
  return outPath;
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outPath = writeEntry(outDir, LINE);
  console.log(`wrote ${outPath} (${LINE.length} chars)`);
}

main();
