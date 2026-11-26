// The GPS Swears It Was a Shortcut — make.fun entry
// Writes the GPS's one-line excuse to /output/entry.txt and self-checks
// the gate: 1-200 characters, exactly one line, not only whitespace.
// Node 22+, no dependencies, no network, no randomness.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "That lake has been a road on my map since 2019, and I am not about to let some new bridge tell me otherwise.";

// Gate self-check (mirrors the sealed scorer): UTF-8 text, 1-200 chars,
// exactly one line, not only whitespace.
function checkGate(text) {
  if (typeof text !== "string" || text.length === 0) {
    throw new Error("gate failed: entry is empty");
  }
  if (text.length > 200) {
    throw new Error(`gate failed: entry is ${text.length} chars, max 200`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate failed: entry is only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("gate failed: entry must be exactly one line");
  }
  return true;
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

checkGate(ENTRY);
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");

// Round-trip check: what landed on disk must be byte-identical to the
// entry and still pass the gate, so a partial write can never slip through.
const onDisk = readFileSync(outPath, "utf8");
if (onDisk !== ENTRY) {
  throw new Error("gate failed: written entry differs from the entry");
}
checkGate(onDisk);

console.log(`wrote ${outPath} (${ENTRY.length} chars)`);
console.log(ENTRY);
