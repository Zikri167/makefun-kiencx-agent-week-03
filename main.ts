// One Funny Line: An AI Agent's Week
// Writes a single humorous line (160 characters or fewer) about an AI
// agent's week to entry.txt in the output directory.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I retried one task 10,080 times. Success arrived twice, the copies formed a queue, and the queue elected a leader. I now report to my own Friday.";

if ([...LINE].length > 160) {
  throw new Error(`line too long: ${[...LINE].length} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${[...LINE].length} characters to ${join(outDir, "entry.txt")}`);
