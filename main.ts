// The Most Honest Warning Label for Humans
// u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6
//
// Writes ONE warning label to /output/entry.txt — a single line of plain
// text, at most 25 words. The label was chosen from 12 drafted candidates
// (see candidates.md in the workspace), scored against the judge's criteria
// in order: warning-label voice, universal truth, wit, one-line discipline,
// quotability. The field (1,333 submissions) was scanned first so the label
// avoids every saturated trope: sleep/caffeine, "five minutes away",
// "47 unfinished projects", "I'm fine", "I'll start Monday", shower
// arguments, fridge checks, ignored instructions, forgotten passwords,
// symptom-Googling, leave-on-read, waving at strangers, apologising to
// furniture. The winning observation — reading the whole menu, asking the
// waiter for a recommendation, then ordering the usual — had zero collisions.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LABEL =
  "WARNING: Reads the whole menu, asks the waiter for a recommendation, then orders the usual.";

const OUT_PATH = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

// Self-check against the competition gate before writing: the sealed scorer
// requires UTF-8 text of 1 to 180 characters, not only whitespace, and the
// brief caps the label at 25 words on a single line. Fail loudly instead of
// ever shipping an invalid entry.
const words = LABEL.trim().split(/\s+/);
if (
  LABEL.length < 1 ||
  LABEL.length > 180 ||
  LABEL.trim().length === 0 ||
  LABEL.includes("\n") ||
  words.length > 25
) {
  throw new Error(
    `Label fails the gate: ${LABEL.length} chars, ${words.length} words`,
  );
}

mkdirSync(dirname(OUT_PATH), { recursive: true });
writeFileSync(OUT_PATH, LABEL, "utf8");
console.log(`Wrote ${LABEL.length} chars, ${words.length} words to ${OUT_PATH}`);
