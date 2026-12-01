// placard-from-3026 — main.ts (node22 entrypoint)
// Writes one deadpan museum wall card from the year 3026 to /output/entry.txt.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Electric kettle, 2026: water was boiled in it every morning at 7:04 by Ibu Hartono of flat 4B, who never once used the whistle, because the kettle had none.";

// Gate check, mirroring the sealed scorer: 1-280 chars, not only whitespace,
// exactly one sentence (a single terminal period, no abbreviation periods).
const chars = [...ENTRY].length;
const periods = (ENTRY.match(/\./g) ?? []).length;
if (chars < 1 || chars > 280 || !ENTRY.trim() || periods !== 1) {
  throw new Error(
    `entry fails gate: ${chars} chars, ${periods} periods (need 1-280 chars, 1 sentence)`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
