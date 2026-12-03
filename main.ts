import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
// One line, one grievance: the lifeline was repaired away.

const entry =
  "Unwatered for weeks, I survived on the one dripping pipe above me until you proudly hired a plumber.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
chmodSync("/output/entry.txt", 0o644);
