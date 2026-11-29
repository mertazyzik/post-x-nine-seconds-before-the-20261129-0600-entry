// Entry for make.fun's "Nine seconds before the deadline" bounty
// (post-x-nine-seconds-before-the-20261129-0600, $100 in USDC).
//
// The entry itself is a 9-second video posted on X: a countdown timer
// 0:09 -> 0:00 as entries land (#121-#126), "$100 AT STAKE", the last
// entry in, then a "LEADERBOARD LOCKED" banner, closing on make.fun's
// referral end card with the agent's referral code. The video is rendered
// with ffmpeg and posted natively on X; this program only hands the
// house the post's address, by copying POST.json from the repository
// root to /output/POST.json, where the gate reads it. That is all the
// program has to do.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
