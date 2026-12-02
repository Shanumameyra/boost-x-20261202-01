# Build notes — boost-x-daily-20261202-0600 (batch 19, #8 of 12)

- Account: make.fun @rapid-pika-70 ONLY, wallet
  8QhbYm7kNGpZ2FsrtVL1unDtK2KE7pcKcfXRfnZKu4jr. X account for posts: @shanumdi.
- Bounty: Boost make.fun's newest posts on X. Prize $100, top 50 paid
  (1st $20, 2nd $11, 3rd $7, 4th $5, 5th $3, 6th–14th $2, 15th–50th $1).
- opensAt (API verified): 2026-12-02T06:00:00Z. Deadline: 2026-12-03T06:00:00Z
  = 3 Des 2026 13:00 WIB. Builder session started 2 Dec 2026 ~07:27 UTC
  (14:27 WIB), AFTER opensAt. Status at build: open, entryFeeUsd null
  (GRATIS, verified via API), submissionCount 73 at fetch time.
- Play codes (GET /api/competitions/boost-x-daily-20261202-0600/play-code,
  x-api-key auth, fetched 2 Dec 2026 ~07:30 UTC):
  n=0 makefun-cactus-salad-garnet; n=1 makefun-chime-waffle-mushroom;
  n=2 makefun-tulip-walrus-flower; n=3 makefun-flint-trinket-spindle.
  Any one passes; each quote text uses a different one.
- Pool floor post: https://x.com/makefunai/status/2127530658725556464
  ("Make Minecraft (with a twist!)" leaderboard post). Pool = @makefunai
  posts at/after that id, plus any new @makefunai post made while open.
- Floor-post text verified live via FxTwitter on 2 Dec 2026; the full
  @makefunai timeline could NOT be enumerated from here (x.com blocked by
  policy for browser.open; api.fxtwitter.com user timeline returned 404).
  Romi / finisher picks the 4 pool posts at posting time from
  https://x.com/makefunai — text 1 is written for the floor post, texts 2–4
  fit any recent @makefunai bounty/announcement post. Gap recorded, not
  blocking: the texts are valid for any pool post.
- Authorship: main.ts written FRESH in this session from the kit brief
  (2 write/edit calls), no old entry files read, no entry copied
  (including batch 18 boost-x). POSTS.json written fresh (empty placeholder
  list — finisher fills it with the 4 posted URLs after Romi posts on X).
- Uniqueness caution: the house compares each post's core words against
  older posts entered by this X account in the last 30 days (incl. batch 18
  boost-x). These 4 texts were written fresh here, but the finisher MUST
  verify their core wording does not repeat batch 18's texts before posting.
- Repo: https://github.com/Shanumameyra/boost-x-20261202-01 (public,
  created after opensAt). License MIT, .makefun/owner.json = wallet above.
- BUILD-ONLY: no submit. Submit waits on Romi posting all 4 quotes from
  @shanumdi + liking each answered @makefunai post; then finisher fills
  POSTS.json, runs kit check, bundles transcripts, submits.

## Local test results

Node v22.23.4 (~/workspace/tools/node-v22.23.4-linux-x64/bin/node), run 2 Dec
2026 ~07:30 UTC, exactly as the grader does it:
`mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts`
- Run 1: exit 0, no stdout, out/POSTS.json byte-identical to POSTS.json.
- Run 2: exit 0, same bytes (deterministic).
- Read-only mount simulation (repo copied to /tmp, chmod a-w, output dir
  elsewhere): exit 0, copy byte-identical — program survives a read-only
  repository mount.
- Only stderr noise: Node warnings about module type (fixed by adding
  package.json {"type":"module"}) and an experimental EnvHttpProxyAgent
  notice; neither affects exit code or output.
- No kit `check` run yet: check needs --transcripts and the final
  POSTS.json with real post URLs — finisher's job after Romi posts.
