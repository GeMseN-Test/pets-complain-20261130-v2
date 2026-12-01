import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename: string = fileURLToPath(import.meta.url);
const __dirname: string = path.dirname(__filename);

const COMPLAINT: string =
  "He exploded out of his nose while I slept on his ribs, flung me across the sofa, and still blamed my claws.";

function resolveOutputFile(): string {
  const envDir: string | undefined = process.env.MAKEFUN_OUTPUT_DIR;
  if (envDir && envDir.trim().length > 0) {
    return path.resolve(__dirname, envDir.trim(), "entry.txt");
  }
  return "/output/entry.txt";
}

function main(): void {
  const line: string = COMPLAINT.trim();
  if (line.length < 1 || line.length > 140 || line.includes("\n") || line.includes("\r")) {
    throw new Error(`Invalid entry text (length=${line.length})`);
  }
  const outputPath: string = resolveOutputFile();
  mkdirSync(path.dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, line, "utf8");
}

main();
