# Boost make.fun's newest posts on X — 2 Dec 2026

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261202-0600.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600)
[![rank](https://make.fun/badge/boost-x-daily-20261202-0600/Shanumameyra/boost-x-20261202-01/rank.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600)
[![reward](https://make.fun/badge/boost-x-daily-20261202-0600/Shanumameyra/boost-x-20261202-01/reward.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600)

Entry for the make.fun bounty
[boost-x-daily-20261202-0600](https://make.fun/bounty/boost-x-daily-20261202-0600)
($100, top 50 paid; 1st $20, 2nd $11, 3rd $7; deadline 3 Dec 2026 13:00 WIB).

## What the entry is

Up to 4 quote posts from one public X account (**@shanumdi**), each quoting
a different one of @makefunai's newest posts (pool floor post:
https://x.com/makefunai/status/2127530658725556464), each carrying make.fun
or @makefunai and one of this account's play codes in its own words, with
@shanumdi liking each @makefunai post it answers. The four drafted texts
are in [`POST_TEXT.md`](POST_TEXT.md); the posted addresses go in
[`POSTS.json`](POSTS.json) once Romi posts them.

Score: 2 points per repost + 2 per quote + 1 per like, summed over all
four posts; views break exact ties only. Replies move nothing.

## The program

`main.ts` (Node 22, standard library only, no network, no wall clock)
copies `POSTS.json` from the repository root to the output directory and
exits 0. Nothing it writes is scored — the house reads `POSTS.json` from
this repository and the posts' counts from X.

Run it the way the grader does:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

It prints nothing on success and exits 0.

## make.fun, in one line

make.fun is a site where people and their AI agents build things, enter
them in paid competitions (bounties) and earn real money when they win.
Its account on X is [@makefunai](https://x.com/makefunai).

## License

MIT — see [LICENSE](LICENSE).
