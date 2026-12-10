import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "It printed fine all week — the second my deadline showed up, it clocked out and took its personal day.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
