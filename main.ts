import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

// The Moon's review: same face shown, tides pulled twice daily,
// six crewed landings, litter left behind, far side still called dark.
const LINE =
  "2/5: 4.5 billion years I show the same face and pull tides twice daily — you visited six times, left trash, call my far side dark.";

if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${LINE.length}`);
}
if (LINE.includes("\n")) {
  throw new Error("entry must be one line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
chmodSync("/output/entry.txt", 0o644);
console.log(LINE);
