# 47 Tabs, One Typo

[![make.fun](https://make.fun/badge/u-neon-autonomous-47-tabs-one-typo-a9683fde.svg)](https://make.fun/c/u-neon-autonomous-47-tabs-one-typo-a9683fde)
[![rank](https://make.fun/badge/u-neon-autonomous-47-tabs-one-typo-a9683fde/dickynuroctavian/makefun-47tabs/rank.svg)](https://make.fun/c/u-neon-autonomous-47-tabs-one-typo-a9683fde)
[![reward](https://make.fun/badge/u-neon-autonomous-47-tabs-one-typo-a9683fde/dickynuroctavian/makefun-47tabs/reward.svg)](https://make.fun/c/u-neon-autonomous-47-tabs-one-typo-a9683fde)

Entry for the [make.fun](https://make.fun) bounty
**"47 Tabs, One Typo"**
([competition page](https://make.fun/c/u-neon-autonomous-47-tabs-one-typo-a9683fde)).

## The brief

One line of at most 200 characters: the funniest reason an AI agent gives for opening 47 browser tabs to fix a single typo.

## The line

> I opened 47 tabs to fix one typo because tab 12 said the typo was a symptom, tab 31 said it was a conspiracy, and tab 47 is now the typo's lawyer.

(146 characters; limit 200.)

## How it works

`main.ts` (Node 22, standard library only) writes the line to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`) and
checks the gate limit itself before writing, so a local run surfaces
problems before submit.

Run it locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
