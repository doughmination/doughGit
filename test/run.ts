/* test/run.ts
 * LICENCED DASL-1.0 (c) Clove Twilight
 */

import { spawnSync } from "node:child_process";
import { readdirSync } from "node:fs";

// Each test file is a plain script that exits non-zero on failure.
// Run each in its own process to isolate environment and database state.
const files = readdirSync("test")
  .filter((name) => name.endsWith(".test.mjs"))
  .sort()
  .map((name) => `test/${name}`);
const failed: string[] = [];

for (const file of files) {
  console.log(`\n=== ${file}`);
  const run = spawnSync(process.execPath, ["--no-env-file", file], {
    stdio: "inherit",
  });
  if (run.error) console.error(run.error);
  if (run.status !== 0) failed.push(file);
}

console.log(failed.length ? `\n✖ failed: ${failed.join(", ")}` : `\n✔ all ${files.length} files passed`);
process.exitCode = failed.length ? 1 : 0;
