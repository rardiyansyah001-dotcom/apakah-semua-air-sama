// Apakah semua air sama? — make.fun entry
// Writes one witty one-line answer (1-140 chars) to /output/entry.txt.
//
// The line answers, in Indonesian, whether all water is the same and why:
// no — zamzam water and sewer water are both H2O; the difference is that
// one is drunk with a prayer and the other with sheer nerve. A sharp,
// distinctly Indonesian contrast (sacred vs. gutter) with a punch twist.

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Tidak — air zamzam dan air got sama-sama H₂O; bedanya, yang satu diminum pakai doa, yang satu pakai nekat.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

// Gate: the scorer only accepts UTF-8 text of 1 to 140 characters.
const chars = [...LINE].length;
if (chars < 1 || chars > 140 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${chars} chars, outside the 1-140 gate`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE + "\n", "utf8");
// The grader collects outputs as another user: leave the file readable.
chmodSync(outFile, 0o644);

// Read back what was written: the gate counts the file's characters,
// so verify the file itself (not just the constant) is in range.
const written = readFileSync(outFile, "utf8").replace(/\n$/, "");
if ([...written].length !== chars || written !== LINE) {
  throw new Error("entry.txt on disk does not match the intended line");
}

console.log(`wrote ${outFile} (${chars} chars)`);
