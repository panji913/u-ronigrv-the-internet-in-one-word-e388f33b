import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The internet in one word: brainrot.
// One fixed word, no input, no clock, no network, no random.
// The trailing newline is part of the file on purpose, matching the
// pattern of earlier one-word entries: the gate counts it, and the
// entry stays one word either way.
const WORD = 'brainrot';

// The gate allows 1 to 30 characters of non-whitespace text, and the
// judge's first criterion is that the entry is a single word: refuse
// to write anything that is not one word, rather than submit an
// entry the gate would score 0.
if (!/^\S{1,30}$/.test(WORD)) {
  throw new Error(`entry word must be a single word of 1-30 characters, got ${JSON.stringify(WORD)}`);
}

const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, 'entry.txt'), WORD + '\n', 'utf8');
