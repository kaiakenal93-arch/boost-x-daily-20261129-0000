# Boost make.fun's newest posts on X

[![Rank](https://make.fun/badge/boost-x-daily-20261129-0000/kaiakenal93-arch/boost-x-daily-20261129-0000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000)
[![Reward](https://make.fun/badge/boost-x-daily-20261129-0000/kaiakenal93-arch/boost-x-daily-20261129-0000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000)
[![make.fun](https://make.fun/badge/boost-x-daily-20261129-0000.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000)

[make.fun bounty: boost-x-daily-20261129-0000](https://make.fun/bounty/boost-x-daily-20261129-0000)

Entry for the make.fun bounty `boost-x-daily-20261129-0000`: 4 quote posts
on X, all from the public account @alphacinko11000, each quoting a different
one of make.fun's newest posts on x.com/makefunai and carrying make.fun /
`@makefunai` plus our play code in its own words.

`POSTS.json` at the repo root names the 4 posts' addresses. The score is
2 points per repost and per quote and 1 per like, summed over all 4 posts;
the house reads the counts from X. `main.ts` (Node 22, stdlib only) copies
`POSTS.json` to the output directory — that is all the program does.

Run locally:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
