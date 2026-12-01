// Standup Alibi Sprint — writes the funniest one-line excuse for missing the
// morning standup to /output/entry.txt.
// Gate: UTF-8 text, 1 to 180 characters, not only white space.
import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "I missed standup because my alarm clock, my cat, and my Wi-Fi formed a union overnight and voted 3–0 that I stay in bed.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
