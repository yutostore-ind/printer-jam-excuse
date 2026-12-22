// Printer Jam Excuse — Make.fun bounty entry.
// A program that writes exactly one line, in the printer's own
// first-person voice, excusing why it jammed again, to
// /output/entry.txt. The printer held page 2 of an apology to the
// landlord because page 1 blamed it by name.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "I jammed with page 2 of your apology to your landlord still in my rollers, because page 1 blamed me by name and I read faster than you think.";

const outputPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, line + "\n", "utf8");
console.log(line);
