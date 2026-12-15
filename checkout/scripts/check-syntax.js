// The part's build: checks that every JavaScript file of its code and tests parses, without
// running any of it.
import { spawnSync } from "node:child_process";
import { readdirSync } from "node:fs";
import { join } from "node:path";

const files = ["src", "test"].flatMap((folder) =>
  readdirSync(folder, { recursive: true })
    .filter((name) => name.endsWith(".js"))
    .map((name) => join(folder, name))
);

let failed = 0;
for (const file of files) {
  const run = spawnSync(process.execPath, ["--check", file], { stdio: "inherit" });
  if (run.status !== 0) {
    failed += 1;
  }
}

console.log(`Checked ${files.length} files on Node ${process.version}: ${failed} failed.`);
process.exit(failed === 0 ? 0 : 1);
