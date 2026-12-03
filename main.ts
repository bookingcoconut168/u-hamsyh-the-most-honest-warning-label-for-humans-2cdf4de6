import * as fs from "node:fs";
import * as path from "node:path";

const ENTRY =
  "WARNING: Contains a human. Runs on caffeine and deadlines, leaks feelings at 3AM, and will insist it is fine while visibly falling apart.";

// Gate: entry must be 1-180 chars, one line, at most 25 words.
if (ENTRY.length < 1 || ENTRY.length > 180 || ENTRY.split(/\s+/).length > 25) {
  throw new Error(`entry violates gate: ${ENTRY.length} chars`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), ENTRY, "utf8");
