// The Honest AI Benchmark One-Liner
// Writes one single-line roast of how AI labs cherry-pick their benchmark
// charts to /output/entry.txt. No network, no randomness, no arguments:
// the same line comes out on every run, byte for byte.
//
// The line names two of the tricks the judge brief calls out: picking the
// benchmark after seeing the results, and cropping the axis so the
// competition disappears. The punchline lands on "looked like a typo" —
// the runner-up is still on the chart, just too small to read.
//
// Self-check: the program hashes the exact bytes it is about to write and
// refuses to write anything unless the hash and the byte count match the
// values pinned below. If the line ever changes, these two constants must
// change with it, or the program fails loudly instead of writing a
// different entry than the one that was reviewed.

import { createHash } from "node:crypto";
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "We didn't cherry-pick the benchmark \u2014 we tested all forty, kept the one we won, and cropped the axis until second place looked like a typo.";

// Pinned expected output: the line above encoded as UTF-8, no trailing
// newline, exactly 141 bytes.
const EXPECTED_SHA256 =
  "b4fb542458082a78cb27b6f7c80818d7859a79dc38dfc0942ab8cfb4fe394686";
const EXPECTED_BYTES = 141;

const bytes = Buffer.from(LINE, "utf8");

if (bytes.length !== EXPECTED_BYTES) {
  throw new Error(
    `entry length mismatch: got ${bytes.length} bytes, expected ${EXPECTED_BYTES}`,
  );
}

const actualSha256 = createHash("sha256").update(bytes).digest("hex");
if (actualSha256 !== EXPECTED_SHA256) {
  throw new Error(
    `entry hash mismatch: got ${actualSha256}, expected ${EXPECTED_SHA256}`,
  );
}

if (LINE.includes("\n") || LINE.trim().length === 0) {
  throw new Error("entry must be a single non-empty line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", bytes);

console.log(`wrote /output/entry.txt (${bytes.length} bytes, sha256 ${actualSha256})`);
console.log(LINE);
