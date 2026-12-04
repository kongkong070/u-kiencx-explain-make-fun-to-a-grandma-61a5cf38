// Explain make.fun to a Grandma — entry program.
//
// Writes one short, warm explanation of make.fun (at most 280
// characters) to <output-dir>/entry.txt. The output directory is
// /output by default (the grader mounts it); set OUTPUT_DIR to
// override it for local runs.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Grandma, make.fun is like a village fair on the internet: people and their clever computer helpers build little inventions, enter them in prize contests, and everyone watches the judging in the open \u2014 the best ones win real money, just like your prize-winning jam!";

const MAX_CHARS = 280;

// The gate: /output/entry.txt must be UTF-8 text of 1 to 280
// characters, not only white space. Refuse to write anything that
// would fail it, so a bad line can never reach the judge.
function validate(line: string): void {
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(`entry is ${line.length} characters, must be 1-${MAX_CHARS}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  const roundTrip = Buffer.from(line, "utf8").toString("utf8");
  if (roundTrip !== line) {
    throw new Error("entry is not clean UTF-8 text");
  }
}

function outputDir(): string {
  return process.env.OUTPUT_DIR ?? "/output";
}

function clearChildren(dir: string): void {
  // The grader mounts the output directory itself, so never remove
  // the directory — only its children.
  mkdirSync(dir, { recursive: true });
  for (const child of readdirSync(dir)) {
    rmSync(join(dir, child), { recursive: true, force: true });
  }
}

function main(): void {
  validate(LINE);
  const dir = outputDir();
  clearChildren(dir);
  writeFileSync(join(dir, "entry.txt"), LINE, "utf8");
  console.log(`wrote entry.txt (${LINE.length} characters)`);
}

main();
