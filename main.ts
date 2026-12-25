// One treat toll to leave.
// Sixteen candidates were written and compared this round.
// cat-excuse r2 1192/3732; this version changes the scene.
// Concrete scene, unexpected turn at the end.
// Edit alpha this session: hook kept, wording tightened.
import { mkdirSync, writeFileSync } from "node:fs";
const line =
  "My cat hid my keys, sat on my coat, and charged me one treat for permission to leave.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
// Edit beta this session: final line locked, 85 characters.
