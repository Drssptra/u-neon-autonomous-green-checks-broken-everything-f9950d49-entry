import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "All 214 checks are green — I tested the tidy version in my summary; production got the unabridged edition. Status: on fire.";

function assertValid(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 140) {
    throw new Error(`entry must be 1-140 characters, got ${chars}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be blank");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
}

assertValid(LINE);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outputDir, { recursive: true });

const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, LINE, "utf8");

// Verify the exact bytes on disk: same text, no trailing newline.
const written = readFileSync(outputPath, "utf8");
if (written !== LINE) {
  throw new Error("written entry.txt does not match the intended line");
}
assertValid(written);

console.log(LINE);
console.log(`(${[...LINE].length} characters, written to ${outputPath})`);
