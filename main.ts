// One Word Monday: exactly one word (<=16 chars) summing up Monday.
// The turn: Monday as an alarm apocalypse — a coined word with wit.
import * as fs from "node:fs";
import * as path from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const MAX_CHARS = 16;
const ENTRY = "Alarmageddon";

function validate(entry: string): void {
  if (entry.length < 1 || entry.length > MAX_CHARS) {
    throw new Error(`entry is ${entry.length} chars, gate needs 1-${MAX_CHARS}`);
  }
  if (entry.includes("\n") || entry.includes("\r") || entry.includes(" ")) {
    throw new Error("entry must be exactly one word");
  }
  if (entry.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

function main(): void {
  validate(ENTRY);
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  fs.writeFileSync(path.join(OUTPUT_DIR, "entry.txt"), ENTRY, "utf8");
  console.log(`entry written (${ENTRY.length} chars)`);
}

main();
