import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The internet in one word: brainrot.
// One fixed word, no input, no clock, no network, no random.
// The trailing newline is part of the file on purpose, matching the
// pattern of earlier one-word entries: the gate counts it, and the
// entry stays one word either way.
const WORD = 'brainrot';

const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, 'entry.txt'), WORD + '\n', 'utf8');
