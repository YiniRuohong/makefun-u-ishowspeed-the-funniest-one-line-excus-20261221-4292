import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { pathToFileURL } from "node:url";
import assert from "node:assert/strict";
import { SENTENCE } from "./sentence.ts";

export function validateSentence(text: string): string {
  if (text.length < 1) {
    throw new Error("sentence must not be empty");
  }
  if (text.length > 199) {
    throw new Error(`sentence must be at most 199 characters, got ${text.length}`);
  }
  if (text !== text.trimEnd()) {
    throw new Error("sentence must not end with whitespace");
  }
  return text;
}

function isInvokedDirectly(): boolean {
  const entry = process.argv[1];
  return entry !== undefined && import.meta.url === pathToFileURL(entry).href;
}

if (isInvokedDirectly()) {
  const outputPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
  const sentence = validateSentence(SENTENCE);

  assert.ok(
    sentence.length >= 1 &&
      sentence.length <= 199 &&
      sentence === sentence.trimEnd(),
    "sentence must be 1-199 characters with no trailing whitespace",
  );

  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, `${sentence}\n`, "utf8");

  console.log(`wrote ${sentence.length} characters to ${outputPath}`);
}
