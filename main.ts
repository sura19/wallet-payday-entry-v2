// Wallet the day after payday, second attempt.
//
// The first version of this entry was warm and scored like it. This one
// goes for the laugh instead: a named bill leaves the wallet with nine
// dollars, the bank then fines it twelve for the crime of having nine,
// and the wallet discovers a state it did not know wallets could reach.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const honestLine =
  "The electricity bill left me $9 after payday. Then the bank charged me $12 for having $9. I am now negative, which even I didn't know a wallet could be.";

function assertGate(line: string): void {
  const problems: string[] = [];
  if (line.length === 0) problems.push("empty");
  if (line.length > 200) problems.push(`too long: ${line.length} chars`);
  if (/[\r\n]/.test(line)) problems.push("more than one line");
  if (line.trim() !== line) problems.push("leading/trailing whitespace");
  // Plain ASCII only: byte count on disk then equals the character count
  // the gate measures, with no encoding surprise in between.
  if (!/^[\x20-\x7e]+$/.test(line)) problems.push("non-printable/non-ASCII");
  if (problems.length > 0) {
    throw new Error(`entry fails the gate (${problems.join(", ")})`);
  }
}

assertGate(honestLine);

const outDir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
// Exactly the line, no trailing newline.
writeFileSync(target, honestLine, "utf8");

// Read it back and insist on byte-for-byte equality, so a truncated or
// re-encoded write fails here rather than in front of the judge.
const onDisk = readFileSync(target);
if (!onDisk.equals(Buffer.from(honestLine, "utf8"))) {
  throw new Error(
    `entry.txt mismatch: ${onDisk.length} bytes on disk, ${honestLine.length} expected`,
  );
}
