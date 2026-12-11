// Boost make.fun's newest posts on X — make.fun bounty entry (Node 22, standard library only)
// Bounty: boost-x-daily-20261210-2000, $100, top 50 paid, deadline 2026-12-11T20:00:00Z
// Entry: @jbong-c on make.fun, X posts by @lljiao2153, play code makefun-fishbowl-medal-gadget
// The four quote posts are listed in POSTS.json; this program only hands their addresses in,
// it does not post, like, or score anything — the posts and their engagement are the entry.
// The program copies POSTS.json from the repository root to /output/POSTS.json and exits 0,
// which is all the program has to do. The entry is the posts themselves: posts of your own on X,
// all from one account, each quoting a different one of make.fun's newest posts on x.com/makefunai,
// make.fun or @makefunai and your play code in each one's own words; the house reads POSTS.json
// from the repository, and their reposts, quotes and likes from X. Nothing this program writes is scored.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
