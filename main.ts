// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Revised after the first run: added the last-night promise so the line
// hits blanket, cold floor, the meeting, and the promise in one breath.
const entry =
  "Fifth snooze. The blanket has custody, the floor's arctic, and that 9 a.m. you swore you'd make last night is starting without you.";

for (const path of ["/output/entry.txt", "./entry.txt"]) {
  try {
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, entry, "utf8");
    break;
  } catch {
    // fall through to the local path
  }
}
console.log(entry);
