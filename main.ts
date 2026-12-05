// SOL Tomorrow: The Sharpest Call Wins — make.fun entry.
//
// Writes one short Solana price call for the Dec 6 close to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
//
// The call: SOL closes Dec 6 at $58.50. The Dec 4 flush fell from
// $68.65 to $52.10 on 4.5x volume, so a 38.2% retrace of that $16.55
// drop is $58.42; invalid if SOL closes below $52.10.
//
// Fixed string, deterministic: no network, no randomness, no clock.
// 172 characters on one line, inside the 1-300 gate.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CALL =
  "SOL closes Dec 6 at $58.50. The Dec 4 flush fell from $68.65 to $52.10 on 4.5x volume, so a 38.2% retrace of that $16.55 drop is $58.42; invalid if SOL closes below $52.10.";

function gateCheck(text) {
  const chars = [...text].length;
  const bytes = Buffer.byteLength(text, "utf8");
  if (chars < 1 || chars > 300) return `length ${chars} outside 1-300`;
  if (bytes > 300) return `byte length ${bytes} over 300`;
  if (text.trim().length === 0) return "only whitespace";
  if (text.includes("\n")) return "must be a single line";
  if (text.endsWith(" ") || text.endsWith("\n")) return "trailing whitespace";
  if (!text.includes("$58.50")) return "missing the forecast price";
  if (!text.includes("$52.10")) return "missing the invalidation level";
  return null;
}

const problem = gateCheck(CALL);
if (problem) throw new Error(`forecast fails the gate: ${problem}`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, CALL, "utf8");

const saved = readFileSync(outPath, "utf8");
if (saved !== CALL) throw new Error("entry.txt does not match the forecast");
const savedProblem = gateCheck(saved);
if (savedProblem) throw new Error(`saved entry fails the gate: ${savedProblem}`);
