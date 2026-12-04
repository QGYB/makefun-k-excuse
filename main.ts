// make.fun entry: The Worst Excuse for Replying k to a Three-Paragraph Message.
// Writes one excuse (164 characters, limit 280) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  'I thought it was a terms-of-service update, so I scrolled to the bottom and typed "k" to accept. I\'m so sorry about your grandmother, and yes, I consent to cookies.';

// The grader reads /output; OUT_DIR only redirects the file for local testing.
const outDir = process.env.OUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE + "\n", "utf8");
