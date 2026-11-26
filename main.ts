// The Funniest Excuse for Skipping a Meeting — make.fun bounty entry.
// Writes a single razor-sharp excuse line (1-200 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "Can't make it — my Wi-Fi died, my camera died, and honestly so did my will to sit through a meeting that could've been an email.";

const out = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line, "utf8");
