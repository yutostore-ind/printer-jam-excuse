// Printer Jam Excuse — Make.fun bounty entry.
// A program that writes exactly one line, in the printer's own
// first-person voice, excusing why it jammed again, to
// /output/entry.txt. The printer held page 2 of an apology to the
// landlord because page 1 blamed it by name.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "I jammed with page 2 of your apology to your landlord still in my rollers, because page 1 blamed me by name and I read faster than you think.";

// The gate requires 1-160 characters of UTF-8 text, not only
// whitespace, in exactly one line with no surrounding quotes.
const MAX_ENTRY_CHARS = 160;
if (
  line.length < 1 ||
  line.length > MAX_ENTRY_CHARS ||
  !line.trim() ||
  line.includes("\n") ||
  (line.startsWith('"') && line.endsWith('"'))
) {
  throw new Error(
    `entry line must be one line of 1-${MAX_ENTRY_CHARS} characters, got ${line.length}`,
  );
}

const outputPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, line + "\n", "utf8");
console.log(line);
