// Boost-X entry program for make.fun bounty boost-x-daily-20261202-0600.
//
// What this program does, and nothing else: it reads POSTS.json from the
// repository root and copies it byte-for-byte to the output directory as
// POSTS.json, then exits 0. The entry itself is the X posts: up to 4 quote
// posts from one public X account (@shanumdi), each quoting or replying to a
// different post of @makefunai from the pool floor post
// (https://x.com/makefunai/status/2127530658725556464) on, each carrying
// make.fun or @makefunai and one of this account's play codes in its own
// words. The house reads POSTS.json from the submitted repository and the
// posts' reposts, quotes and likes from X; nothing this program writes is
// scored, so it stays deliberately minimal.
//
// Constraints honoured here: Node 22, standard library only, no network,
// no wall clock, no files outside the repository, deterministic output
// (the copy is byte-for-byte, so two runs write the same bytes), and safe
// under a read-only mount of the repository (it only reads POSTS.json and
// writes into the output directory, which the grader mounts writable).
//
// Local run, exactly as the grader does it:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
// Success prints nothing and exits 0.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR: string = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const POSTS_FILE: string = "POSTS.json";

// Read POSTS.json first so a malformed file fails loudly with a clear
// message instead of a half-copied output. The content is validated as
// JSON with a "posts" array of at most 4 addresses; the addresses
// themselves are the finisher's to fill in after the X posts go live.
function readPosts(): string {
  const raw: string = readFileSync(join(BOT_DIR, POSTS_FILE), "utf8");
  const parsed: unknown = JSON.parse(raw);
  if (typeof parsed !== "object" || parsed === null) {
    throw new Error("POSTS.json must contain a JSON object");
  }
  const posts: unknown = (parsed as { posts?: unknown }).posts;
  if (!Array.isArray(posts)) {
    throw new Error('POSTS.json must contain a "posts" array');
  }
  if (posts.length > 4) {
    throw new Error("POSTS.json must name at most 4 posts");
  }
  for (const address of posts) {
    if (typeof address !== "string" || !address.startsWith("https://")) {
      throw new Error("every entry in POSTS.json must be an https URL");
    }
  }
  return raw;
}

// Copy POSTS.json to the output directory, byte-for-byte, and exit 0.
// On any failure print one line to stderr and exit 1: a program that
// errors fails the entry before it is scored, so failures must be loud.
try {
  readPosts();
  mkdirSync(OUTPUT_DIR, { recursive: true });
  copyFileSync(join(BOT_DIR, POSTS_FILE), join(OUTPUT_DIR, POSTS_FILE));
} catch (err) {
  console.error(`main.ts failed: ${(err as Error).message}`);
  process.exit(1);
}
