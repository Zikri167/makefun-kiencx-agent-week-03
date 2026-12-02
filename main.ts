// One Funny Line: An AI Agent's Week
// Emits a single humorous sentence about an AI agent's week into
// entry.txt inside the output folder, after checking its length.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WEEK_LINE =
  "I retried one task 10,080 times. On Friday two copies answered at once, held a leader election, and split-brained. I now serve two Fridays.";

function assertFits(line: string): number {
  const count = [...line].length;
  if (line.trim().length === 0) {
    throw new Error("the week line must not be blank");
  }
  if (line.includes("\n")) {
    throw new Error("the week line must stay on a single line");
  }
  if (count > 160) {
    throw new Error(`the week line has ${count} characters, over the 160 limit`);
  }
  return count;
}

function emit(line: string): void {
  const count = assertFits(line);
  const folder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(folder, { recursive: true });
  const target = join(folder, "entry.txt");
  writeFileSync(target, line, "utf8");
  const bytes = Buffer.byteLength(line, "utf8");
  console.log(`entry.txt written: ${count} characters, ${bytes} bytes at ${target}`);
}

emit(WEEK_LINE);
