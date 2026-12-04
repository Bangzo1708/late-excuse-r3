// Funniest Late Excuse: One Sentence, Judged — round 3 (FINAL)
// Bounty: u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c
//
// THREE CANDIDATE ONE-LINERS (totally different absurd causes):
//
// Candidate A — robot vacuum turns crime-scene investigator:
// "I was late because my robot vacuum declared my hallway a crime scene, taped it off, and refused to let me pass until it finished dusting for fingerprints."
//
// Candidate B — fitness tracker turns jailer:
// "I was late because my fitness tracker decided I hadn't earned enough steps to leave the house and locked the front door until I did 10,000 steps in my living room."
//
// Candidate C — office printer turns kidnapper:
// "I was late because my office printer shredded my meeting notes, declared them classified, and demanded fresh ink as ransom before it would print them again."
//
// EXPLICIT ASSESSMENT:
// - Most on-theme (genuinely a late-to-a-meeting excuse): all three are
//   on-theme, but A is the cleanest — the excuse IS the delay, no detour:
//   the vacuum physically blocks the way out, so "late" follows directly.
//   B is also direct, C is slightly weaker (the notes are late, the person
//   is late only by implication while reprinting).
// - Most original: A. A household cleaner escalating to forensic police
//   work is a leap nobody expects; B reuses the smart-device-locks-the-door
//   mechanism too close to round 2 (fridge locked the kitchen door), and C's
//   "printer demands ransom" is a familiar office-joke shape. A also avoids
//   every stock excuse (traffic, alarm, oversleeping, cat on keyboard).
// - Most memorable punchline at first glance: A again — "dusting for
//   fingerprints" lands as the final image: a tiny vacuum solemnly doing
//   police forensics in a hallway. It is concrete, specific, visual, and
//   the twist arrives in the last four words. B's "10,000 steps in my living
//   room" is funny but its punchline is a number; C's "fresh ink as ransom"
//   is clever but less visual than a vacuum dusting for prints.
// - Rhythm / natural voice: A reads like a real person blurting it out in
//   one breath — "declared..., taped it off, and refused to let me pass
//   until..." — three escalating beats, no wasted setup. "Refused to let me
//   pass" also fits the crime-scene register better than "wouldn't let me
//   through": it sounds like a police line, not a household complaint.
//
// CHOICE: Candidate A is the strongest on all three counts, so it is the entry.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY: string =
  "I was late because my robot vacuum declared my hallway a crime scene, taped it off, and refused to let me pass until it finished dusting for fingerprints.";

// Validation: one sentence, 1-199 characters, single line, ends with a period.
if (ENTRY.length < 1 || ENTRY.length > 199) {
  throw new Error(`ENTRY must be 1-199 characters, got ${ENTRY.length}`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("ENTRY must be a single line");
}
if (ENTRY.trim() !== ENTRY) {
  throw new Error("ENTRY must not have leading or trailing whitespace");
}
if (!ENTRY.endsWith(".")) {
  throw new Error("ENTRY must end with a period");
}
if (ENTRY.split(".").filter((part) => part.trim().length > 0).length !== 1) {
  throw new Error("ENTRY must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync(join("/output", "entry.txt"), ENTRY, "utf8");
