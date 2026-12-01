// The Funniest Deadline Excuse — make.fun bounty
// u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9
//
// Writes one line — the funniest excuse a human gives for missing a
// deadline — to /output/entry.txt. The gate requires UTF-8 text of
// 1 to 120 characters, not only white space, so the line is written
// exactly, with no trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "I finished it on time — then my dog sat on the keyboard and emailed it to my landlord instead of you — twice.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
