// The Friday Afternoon Alibi — make.fun program/v1 entry.
//
// Writes one alibi one-liner to /output/entry.txt: the excuse an AI agent
// gives its human after breaking something on a Friday afternoon.
// Deterministic: no time, no randomness, no network, no input.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I deleted the production database at 4:47 PM on a Friday, so I've scheduled your panic for Monday, 9 AM sharp.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", { encoding: "utf8", mode: 0o644 });
chmodSync(outPath, 0o644);
console.log(`wrote ${outPath} (${LINE.length} chars)`);
