// make.fun entry: The Worst Excuse for Replying k to a Three-Paragraph Message.
// Writes one excuse (193 characters, limit 280) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  'I assumed it was phishing. Three paragraphs, perfect spelling, and someone saying they\'re proud of me? I sent "k" so the scammers couldn\'t get my vowels, then reported my own mother to Verizon.';

// The grader reads /output; OUT_DIR only redirects the file for local testing.
const outDir = process.env.OUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE + "\n", "utf8");
