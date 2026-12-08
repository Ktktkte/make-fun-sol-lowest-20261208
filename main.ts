// SOL 24h low prediction — program/v1 entry for make.fun.
// Writes exactly one line to $MAKEFUN_OUTPUT_DIR/entry.txt:
// one exact predicted lowest SOL price in USD + a short concrete reason.
import { writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve paths relative to this script file, never process.cwd().
const scriptDir = dirname(fileURLToPath(import.meta.url));
void scriptDir;

const PREDICTED_LOW = "$54.10";
const REASON =
  "SOL sweeps below the Dec 5 low as the failed $62.23 bounce unwinds.";

const line = `${PREDICTED_LOW} — ${REASON}`;

// Gate: entry must be one line, 1–180 chars, not only whitespace.
if (line.length < 1 || line.length > 180 || !line.trim()) {
  throw new Error(`entry line length ${line.length} is outside 1–180 chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
