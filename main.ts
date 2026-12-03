import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// One-star review, written by the house cat, of its owner's WFH setup.
// v2: sharper grievance (typed-over tail, a moment every cat owner knows)
// and a punchline that lands (the cat escalates to HR).
const ENTRY =
  "One star. He stole my sunny chair, types over my tail, and talks to a glowing box all day. HR has been notified.";

const ROOT = dirname(fileURLToPath(import.meta.url));
void ROOT; // entry text is embedded; no file reads, so no CWD dependence.

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
