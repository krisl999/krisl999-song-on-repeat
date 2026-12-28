import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import assert from "node:assert/strict";

const EXPECTED =
  "My longest repeat is Cat Stevens' 'Father and Son': 31 years, at 16 singing the son in headphones, at 47 one earbud in before my kids wake, thumb replaying the father: 'take your time, think a lot.'";

const dir = mkdtempSync(join(tmpdir(), "song-entry-"));
const out1 = join(dir, "a", "entry.txt");
const out2 = join(dir, "b", "entry.txt");

// Node 22+ runs TypeScript directly by stripping types.
execFileSync(process.execPath, ["main.ts", out1], { stdio: "inherit" });
execFileSync(process.execPath, ["main.ts", out2], { stdio: "inherit" });

const a = readFileSync(out1, "utf8");
const b = readFileSync(out2, "utf8");
assert.equal(a, b, "two runs must write identical bytes");
assert.ok(a.endsWith("\n") && !a.endsWith("\n\n"), "single trailing newline");
const line = a.trimEnd();
assert.equal(line, EXPECTED, "exact final line, no drift");
assert.ok(!line.includes("\n") && !line.includes("\r"), "exactly one line");
assert.ok(line.length >= 1 && line.length <= 200, `1-200 chars, got ${line.length}`);
assert.ok(line.trim().length > 0, "not only whitespace");
assert.ok(Buffer.byteLength(a, "utf8") <= 202, "byte budget incl. newline");
// Judge-brief coverage, pinned so edits cannot silently drop a criterion:
for (const needle of ["longest repeat", "Cat Stevens", "Father and Son", "31 years", "at 16 singing the son", "headphones", "at 47 one earbud", "before my kids wake", "thumb replaying the father", "take your time, think a lot"]) {
  assert.ok(line.includes(needle), `must keep: ${needle}`);
}
console.log(`ok: ${line.length} chars, ${Buffer.byteLength(a, "utf8")} bytes`);
console.log(line);
