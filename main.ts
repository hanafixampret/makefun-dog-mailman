import { writeFileSync, mkdirSync } from "node:fs";

const ENTRY =
  "He delivers letters I can't eat, wiggles his fingers through my slot, then runs. One star — but I'll be at the gate tomorrow, same time, same teeth.";

// Gate from the kit: /output/entry.txt must be UTF-8 text of 1 to 200
// characters, a single line, not only white space.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry is ${ENTRY.length} characters, gate is 1-200`);
}
if (ENTRY.trim().length === 0 || ENTRY.includes("\n")) {
  throw new Error("entry must be one non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY);
