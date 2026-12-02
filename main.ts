import { mkdirSync, writeFileSync } from "node:fs";

// The Microwave's Best Excuse: one line, at most 280 characters.
// The microwave's own excuse for heating nothing while the plate
// still spins: deadpan first person, one specific detail (the
// magnetron), and a twist that lands at the end. Single sentence,
// no hashtag, no stage direction, kitchen friendly.
const ENTRY =
  "The magnetron filed for early retirement, so now I just spin the plate and hum like the job still matters.";

// Self-check gate: entry must be 1-280 characters, not only whitespace.
// Counted in code points ([...ENTRY].length) so the gate matches the
// scorer's character count even for non-ASCII text. The entry must also
// be a single sentence: no second sentence, hashtag or stage direction
// doing the work for it (judge criterion 3).
const CHARS = [...ENTRY].length;
if (CHARS < 1 || CHARS > 280 || !ENTRY.trim()) {
  throw new Error(`entry gate failed: ${CHARS} chars`);
}
if (ENTRY.split(/[.!?]\s+/).filter(Boolean).length > 1) {
  throw new Error("entry gate failed: more than one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${CHARS} chars)`);
