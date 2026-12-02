// Late Line, Big Laugh — one straight-faced excuse, written deterministically.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry I'm late — one shoe was by the door, the other in the fridge. I have questions too.";

function validate(line: string): void {
  // The gate accepts UTF-8 text of 1-140 characters in total, counting the
  // trailing newline this program appends, and rejects whitespace-only text.
  // Checking every condition here means a bad edit to LINE fails loudly at
  // run time instead of silently producing an invalid entry.
  if (typeof line !== "string") {
    throw new Error("line must be a string");
  }
  if (line.trim().length === 0) {
    throw new Error("line must not be empty or only whitespace");
  }
  if (line !== line.trim()) {
    throw new Error("line must be a single trimmed line");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must not contain CR or LF");
  }
  // Count code points rather than UTF-16 units so characters outside the
  // basic multilingual plane are measured the way a character gate would.
  const characterCount = [...line].length;
  if (characterCount + 1 < 1 || characterCount + 1 > 140) {
    throw new Error("line plus trailing newline must fit within 140 characters");
  }
}

validate(LINE);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");
