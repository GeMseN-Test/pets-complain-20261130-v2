import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const COMPLAINT =
  "He buys forty-dollar salmon oil for my fur, then screams when I roll in one sun-baked frog to lock the scent in.";

function resolveOutputPath(): string {
  const envDir = process.env.MAKEFUN_OUTPUT_DIR?.trim();
  if (envDir) {
    return resolve(envDir, "entry.txt");
  }
  const scriptDir = dirname(fileURLToPath(import.meta.url));
  return resolve(scriptDir === "/" ? "/output" : "/output", "entry.txt");
}

function main(): void {
  const line = COMPLAINT.trim();
  if (line.length === 0 || line.length > 140 || line.includes("\n")) {
    throw new Error(`Invalid entry length or multiline output: ${line.length}`);
  }
  const outPath = resolveOutputPath();
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, line, "utf8");
}

main();
