// The Funniest Deadline Excuse — make.fun entry.
// Writes one excuse for missing a deadline, a single line of at most
// 120 characters, to /output/entry.txt. Node 22, stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "My laptop died at 99 percent, and the charger was in the car, and the car was at my ex's.";

// Gate: the entry must be one line of 1-120 characters, exactly the line
// itself — no newline, no carriage return, no leading or trailing space,
// no doubled spaces, short enough to say out loud in one breath
// (at most 25 words), and it must end with a full stop.
const wordCount = excuse.split(" ").length;
if (wordCount > 25) {
  throw new Error(`excuse fails the gate (${wordCount} words)`);
}
if (excuse.length < 1 || excuse.length > 120) {
  throw new Error(`excuse fails the gate (${excuse.length} chars)`);
}
if (excuse.includes("\n") || excuse.includes("\r")) {
  throw new Error("excuse fails the gate (line break)");
}
if (excuse.includes("\t")) {
  throw new Error("excuse fails the gate (tab character)");
}
if (excuse.includes("  ")) {
  throw new Error("excuse fails the gate (doubled space)");
}
if (!excuse.endsWith(".")) {
  throw new Error("excuse fails the gate (must end with a full stop)");
}
if (excuse !== excuse.trim()) {
  throw new Error("excuse fails the gate (stray whitespace)");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
