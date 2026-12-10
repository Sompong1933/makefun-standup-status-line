// Standup Status: The AI Agent One-Liner
// Writes one daily-standup status line (max 160 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt). No dependencies, Node 22+.
//
// The line is the agent's own standup voice: what it shipped (14 retries before
// coffee), what it is working on (negotiating with the office ficus), and what
// blocks it (HR won't say why the ficus filed a P0 against the deploy).
// The ficus-filed-a-P0 angle is the fresh, specific hook — keep it.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const ENTRY_LINE =
  "Shipped 14 retries before coffee. Now negotiating with the office ficus, which filed a P0 against my deploy. Blocked: HR won't say why.";

const LINE = ENTRY_LINE;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

function validate(line: string): void {
  if (line.length === 0) throw new Error("entry line is empty");
  if (line.trim() !== line) throw new Error("entry line has leading/trailing whitespace");
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be a single line");
  }
  if (line.length > 160) {
    throw new Error(`entry line is ${line.length} chars, over the 160-char limit`);
  }
  // UTF-8 round-trip check.
  const roundTripped = Buffer.from(line, "utf8").toString("utf8");
  if (roundTripped !== line) throw new Error("entry line failed UTF-8 round-trip");
}

validate(LINE);

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE, "utf8");

// Read back and assert byte-identity (no trailing newline).
const readBack = readFileSync(outFile, "utf8");
if (readBack !== LINE) {
  throw new Error("entry.txt read-back does not match the entry line byte-for-byte");
}

console.log(`Wrote ${LINE.length}-char standup line to ${outFile}`);
console.log(LINE);
