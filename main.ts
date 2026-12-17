import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Prod Is Down (the intern just learned what 'quick fix' means)";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
