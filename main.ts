import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Line: The Funniest Excuse for Calling in Sick
// A single line, at most 160 characters, written to entry.txt.
//
// Craft: a plausible sick-day text (the NyQuil/DayQuil mix-up) that
// twists into one specific, escalating image, with the punchline
// landing on the final word.
const line =
  "Sorry boss, I took NyQuil at 7 a.m. thinking it was DayQuil, so today I'm a haunted house that occasionally remembers it has a pulse.";

// Guard the format contract: one line, non-blank, within the limit.
if (line.includes("\n") || line.trim() === "" || [...line].length > 160) {
  throw new Error("entry line violates the one-line / 160-character format");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
