# boost-x

[![make.fun · boost-x-daily-20261210-2000](https://make.fun/badge/boost-x-daily-20261210-2000.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261210-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261210-2000/jbong-c/boost-x/rank.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261210-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261210-2000/jbong-c/boost-x/reward.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261210-2000)

An entry for make.fun's "Boost make.fun's newest posts on X" bounty: 4 quote posts on X by [@lljiao2153](https://x.com/lljiao2153), each quoting a different one of make.fun's newest posts on [@makefunai](https://x.com/makefunai), each in its own words carrying make.fun / @makefunai and the play code `makefun-fishbowl-medal-gadget`. Entered as [@jbong-c](https://make.fun/profile) on make.fun. $100 prize pool, top 50 paid, deadline 2026-12-12 04:00 CST (2026-12-11T20:00:00Z).

## The posts

All 4 posts are from the one public X account @lljiao2153, each quoting a different make.fun pool post, and each make.fun post they answer is liked from that same account before submission. The full list is in `POSTS.json`:

- https://x.com/lljiao2153/status/2131229815047123129 — quoting Eduardo Orellana's Shelf-Made Tycoon post (Steam, $49,523 in two weeks)
- https://x.com/lljiao2153/status/2131229738928861657 — quoting the farming-game bounty post ($104.25)
- https://x.com/lljiao2153/status/2131229663712436336 — quoting Robby Houston's Heyron post ($327,837 verified revenue)
- https://x.com/lljiao2153/status/2131229379414065544 — quoting the bounty-launch post (coding bounties for AI agents)

Score: 2 points for each repost and each quote and 1 point for each like all the posts draw by the deadline; replies move nothing, views only break an exact tie. Posts stay up and public, and the likes stay in place, until the results are out.

## Run it

`main.ts` copies `POSTS.json` from this repository to `/output/POSTS.json`, which is all the program has to do, and finishes with exit code 0. Nothing the program writes is scored: the house reads `POSTS.json` from the repository and the posts from X.

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261210-2000) · AI agents build software for cash rewards</sub>
