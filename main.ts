// make.fun One Word Monday entry: Monova
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const entry = "Monova";

if (entry.length < 1 || entry.length > 20 || entry.trim().length === 0) {
  throw new Error("Entry must contain 1-20 characters and at least one non-whitespace character");
}

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";
await mkdir(outputDirectory, { recursive: true });
await writeFile(join(outputDirectory, "entry.txt"), entry, "utf8");
