import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one-sentence debugging rule: the real trap is environment drift,
// and the same-day move is to diff the two environments before reading code.
// Gate: 1-200 characters (this rule is 199).
const MAX_CHARS = 200;

const entry =
  "When a bug only happens in production, stop reading code and diff the environments first: print the exact Node version, env vars and dependency list from both machines — the drift is usually the bug.";

if (entry.length < 1 || entry.length > MAX_CHARS || entry.trim().length === 0) {
  throw new Error(`entry must be 1-${MAX_CHARS} non-blank characters, got ${entry.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
