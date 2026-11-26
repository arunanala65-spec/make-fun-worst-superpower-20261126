import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The worst superpower: flawless key duplication, gated to doors that
// need no key at all. Deadpan, concrete, and picturable in one breath.
const entry =
  "I can duplicate any key, but only for doors that are already standing wide open.";

function validate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 140) {
    throw new Error(`entry must be 1 to 140 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
}

validate(entry);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(entry);
