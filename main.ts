import { mkdirSync, writeFileSync } from "node:fs";

// One brutally honest changelog line about the snooze-button habit:
// removing the button did not fix the waking-up bug — the user just
// reimplemented snooze by hand with six alarms. Concrete numbers
// (6 alarms, 6:00 to 6:35), flat release-note tone, funniest phrase
// last, joke never explained.
const line =
  "v1.2.0: Snooze button removed; user now sets 6 alarms from 6:00 to 6:35. Snooze reimplemented by hand.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line.length + " chars");
