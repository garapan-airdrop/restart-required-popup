// Restart Required to Update: The Honest One-Line Popup
// make.fun bounty u-bryanphan-restart-required-to-update-the-honest-one-38780de7
// Writes one brutally honest popup line to <output>/entry.txt.
// Node 22, no dependencies, deterministic, no network, no clock, no reads
// of anything outside this file.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Restart Required: we waited until you were 40 tabs deep, mid-sentence, at 2:47 AM, to install an update that changes literally nothing you can see. [Restart now] [Mourn first]";

function outputDir(): string {
  const fromEnv = process.env.OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) return fromEnv;
  return "/output";
}

function writeEntry(dir: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), LINE, "utf8");
}

const fromEnv = process.env.OUTPUT_DIR;
if (fromEnv && fromEnv.trim().length > 0) {
  writeEntry(fromEnv);
} else {
  // Preferred location is /output (the grader's mount). If it cannot be
  // created there (e.g. read-only root), fall back to ./output.
  try {
    writeEntry("/output");
  } catch {
    writeEntry(join(process.cwd(), "output"));
  }
}
