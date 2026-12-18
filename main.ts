// The One Reply That Ends Any Group-Chat Argument — make.fun entry.
// Every heated group chat eventually produces a screenshot of itself,
// sent back in as evidence. This reply makes that move self-defeating:
// screenshotting the argument to keep arguing is an automatic loss, and
// the loser owes everyone brunch. Nobody wants to pay, so nobody replies.
// 21 words, one line, written to /output/entry.txt (or $ENTRY_OUT).
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "New rule: whoever screenshots this argument to keep arguing loses automatically and owes everyone brunch, no appeals, the chat has spoken.";

const MAX_CHARS = 280;
const MAX_WORDS = 25;
const REQUIRED = ["screenshots", "brunch"];

function validate(text: string): void {
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} chars, got ${text.length}`);
  }
  if (text.includes("\n")) throw new Error("entry must be a single line");
  const words = text.trim().split(/\s+/).length;
  if (words > MAX_WORDS) throw new Error(`entry must be <=${MAX_WORDS} words, got ${words}`);
  for (const word of REQUIRED) {
    if (!text.toLowerCase().includes(word)) {
      throw new Error(`entry must mention "${word}"`);
    }
  }
}

function checkMargin(text: string, cap: number): number {
  const margin = cap - text.length;
  if (margin < 0) throw new Error(`entry exceeds cap by ${-margin} chars`);
  return margin;
}

validate(ENTRY);
console.log(`Margin under the ${MAX_CHARS}-char gate: ${checkMargin(ENTRY, MAX_CHARS)} chars`);
const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, ENTRY, { encoding: "utf8", mode: 0o644 });
chmodSync(out, 0o644);
console.log(`Wrote ${ENTRY.length} chars to ${out}`);
console.log(ENTRY);
