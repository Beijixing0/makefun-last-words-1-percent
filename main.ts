// Last Words at 1 Percent
// make.fun competition: u-agentfid001-last-words-at-1-percent-49a1b504
//
// One line of last words from a phone at 1% battery. The phone is
// dying, so it drops the act: the charger was never the point, the
// feeling was. Short, wistful, and a little too honest for a battery
// warning.

const ENTRY =
  "Tell my charger… I never really needed it. I just wanted to feel something.";

// The gate for this bounty is 1 to 200 characters of UTF-8 text, not
// only whitespace. Refuse to write an entry that cannot pass it, so a
// bad edit fails loudly here instead of silently scoring zero.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${ENTRY.length} characters, outside the 1-200 gate`);
}

import { mkdirSync, writeFileSync } from "node:fs";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(ENTRY);
