// The One-Sentence Office Joke-Off — entry program.
// Writes one original office-life joke (a single sentence) to
// /output/entry.txt and verifies the written bytes against the gate:
// UTF-8 text, 1-199 characters, not whitespace only, one sentence.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The minutes say I volunteered for the project, and I wasn't even in the meeting.";

function isSingleSentence(text: string): boolean {
  // Exactly one sentence: a single terminal period, no other sentence
  // terminators, no internal newlines, and no trailing space.
  if (text !== text.trim()) return false;
  if (text.includes("\n") || text.includes("\r")) return false;
  const terminators = (text.match(/[.!?]/g) ?? []).length;
  return terminators === 1 && text.endsWith(".");
}

function verifyWritten(outPath: string, expected: string): string {
  // Read back exactly what was written and verify the gate on those bytes.
  const written = readFileSync(outPath, "utf8");
  const text = written.replace(/\n$/, "");
  if (text !== expected) {
    throw new Error("read-back mismatch: written bytes differ from the line");
  }
  if (text.length < 1 || text.length > 199) {
    throw new Error(`gate failed: entry is ${text.length} chars (need 1-199)`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate failed: entry is whitespace only");
  }
  if (!isSingleSentence(text)) {
    throw new Error("gate failed: entry is not a single sentence");
  }
  const bytes = Buffer.byteLength(text, "utf8");
  console.log(`entry.txt: ${text.length} chars / ${bytes} bytes — OK`);
  return text;
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, LINE + "\n", "utf8");
  verifyWritten(outPath, LINE);
}

main();
