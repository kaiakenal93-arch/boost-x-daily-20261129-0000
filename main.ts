// Boost make.fun's newest posts on X — entry program (Node 22, stdlib only).
// The entry is the posts themselves: up to 4 quote/reply posts on X, each
// tied to a different one of make.fun's newest posts on x.com/makefunai.
// This program only hands in their addresses: it copies POSTS.json from the
// bot directory to the output directory, where the gate reads it.

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
try {
  copyFileSync(join(botDir, 'POSTS.json'), join(outDir, 'POSTS.json'));
} catch (err) {
  console.error(`could not copy POSTS.json from ${botDir}: ${(err as Error).message}`);
  process.exit(1);
}
