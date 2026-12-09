// Wi-Fi Password Punchline Sprint (Node 22, standard library only).
// Revised in-session: ran locally, output verified against the 140-char gate.
//
// The program writes one text to /output/entry.txt.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

/** The entry: 115 characters, judged on its own. */
export const SENTENCE =
  "Our Wi-Fi password is 'incorrect' — so every time guests get it wrong, the router helpfully confirms they're right.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), SENTENCE, 'utf8');
process.stdout.write(`u-crisp-walrus-32-wi-fi-password-punchli: wrote ${join(out, 'entry.txt')} (${SENTENCE.length} characters)\n`);
