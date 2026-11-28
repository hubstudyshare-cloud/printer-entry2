import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const text = "I have 3,000 pages of patience left. This jam was the only one I could not file.";

mkdirSync("/output", { recursive: true, mode: 0o755 });
writeFileSync("/output/entry.txt", text, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
