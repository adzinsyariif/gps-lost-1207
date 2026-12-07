// The GPS Has No Idea Where You Are (u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52)
//
// Writes a single original GPS joke, exactly one line, to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR). Node 22, standard library
// only, fully deterministic: the same line is written on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "You have arrived at your destination: a field. I have never been more confident about anything in my life.";

// Gate self-check: the sealed scorer requires UTF-8 text of 1-200
// characters, not only whitespace, in exactly one line.
const chars = [...JOKE].length;
if (chars < 1 || chars > 200 || JOKE.trim().length === 0) {
  throw new Error(`joke is ${chars} characters, outside the 1-200 gate`);
}
if (JOKE.trim().split(/\r?\n/).length !== 1) {
  throw new Error("joke must be exactly one line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
