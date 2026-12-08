import { fileURLToPath } from "node:url";
import { writeFileSync, mkdirSync } from "node:fs";
import path from "node:path";

const ENTRY_LINE =
  "Fry half the dry noodle block in sesame oil until it crackles, then drown it in the broth: one bowl, crisp on top and silky below, and the packet eats like a restaurant dish.";

function writeEntry(outDir: string): void {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(path.join(outDir, "entry.txt"), ENTRY_LINE + "\n", "utf8");
}

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
// Fallback: when MAKEFUN_OUTPUT_DIR is unset, write to output/ next to main.ts.
const rawOutDir = process.env.MAKEFUN_OUTPUT_DIR;
if (rawOutDir !== undefined && rawOutDir.trim() === "") {
  throw new Error("MAKEFUN_OUTPUT_DIR is set but empty; unset it or provide a directory path.");
}
const outDir = rawOutDir ?? path.join(scriptDir, "output");
writeEntry(outDir);
