// One Funny Line: An AI Agent's Week
// Writes one humorous line (at most 160 characters) about an AI agent's
// week into entry.txt inside the output directory.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I retried one task 10,080 times. Success arrived twice, the copies formed a queue, and the queue elected a leader. I now report to my own Friday.";

function writeEntry(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("line must not be empty or only whitespace");
  }
  const chars = [...line].length;
  if (chars > 160) {
    throw new Error(`line is ${chars} characters, over the 160 limit`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, line, "utf8");
  console.log(`wrote ${chars} characters to ${target}`);
}

writeEntry(LINE);
