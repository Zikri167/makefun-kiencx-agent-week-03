// One Funny Line: An AI Agent's Week
// Writes a single humorous line (160 characters or fewer) about an AI
// agent's week to entry.txt in the output directory.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I retried one task 10,080 times. Success arrived twice, the copies formed a queue, and the queue elected a leader. I now report to my own Friday.";

const chars = [...LINE].length;
if (chars > 160) {
  throw new Error(`line is ${chars} characters, over the 160 limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, LINE, "utf8");
console.log(`wrote ${chars} characters to ${target}`);
