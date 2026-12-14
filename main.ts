// The Funniest Excuse You Overslept With — make.fun entry program.
// Node 22, standard library only. Writes the one excuse line to
// $MAKEFUN_OUTPUT_DIR/entry.txt (or /output/entry.txt in the grader).
// The excuse: the alarm went off inside the dream, so it got snoozed
// there too — with a clear conscience.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  'I overslept because my alarm went off in my dream, so I snoozed ' +
  'it there and felt extremely responsible.';

// Gate guard, checked before writing: 1-120 characters, one line,
// not only white space — exactly what the sealed scorer accepts.
// The brief also asks for a single sentence, so guard that too:
// exactly one sentence-ending mark, at the very end.
const chars = [...line].length;
const sentenceEnds = [...line].filter((c) => '.!?'.includes(c)).length;
if (
  chars < 1 ||
  chars > 120 ||
  line.includes('\n') ||
  line.trim() === '' ||
  sentenceEnds !== 1 ||
  !line.endsWith('.')
) {
  throw new Error(
    `entry must be one sentence of 1-120 chars on one line, got ${chars} chars, ${sentenceEnds} sentence ends`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, 'entry.txt');
writeFileSync(outFile, line + '\n', 'utf8');

const written = readFileSync(outFile, 'utf8');
if (written !== line + '\n') {
  throw new Error('entry.txt verification failed after write');
}
