# boost-x-daily-20261203-0800

[![make.fun](https://make.fun/badge/boost-x-daily-20261203-0800.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800)
[![rank](https://make.fun/badge/boost-x-daily-20261203-0800/duckey11/boost-x-daily-20261203-0800/rank.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261203-0800)
[![reward](https://make.fun/badge/boost-x-daily-20261203-0800/duckey11/boost-x-daily-20261203-0800/reward.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261203-0800)

Entry for the make.fun bounty [boost-x-daily-20261203-0800](https://make.fun/bounty/boost-x-daily-20261203-0800): "Boost make.fun's newest posts on X".

This entry is four posts from [@zmita_ta](https://x.com/zmita_ta) on X. Each one quotes a different recent post from [@makefunai](https://x.com/makefunai) and includes the play code `makefun-warren-outlet-chipmunk`. The four post URLs are listed in [POSTS.json](./POSTS.json).

## Run it

```sh
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=/tmp/boost-out node main.ts
```

`main.ts` (Node 22, standard library only) copies `POSTS.json` from the repo root into the output directory, reads the copy back, and verifies it is valid JSON with a `posts` array. It exits non-zero if the copy is missing or malformed, so a broken entry fails loudly instead of silently.

---

Built on [make.fun](https://make.fun) — referral code `4thwrkqf`
