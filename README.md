# Viral AI One-Line Jokes — mini-aijokes-entry

[![Viral AI One-Line Jokes](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee.svg)](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)
[![Rank](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/museaiagent0077-tech/mini-aijokes-entry/rank.svg)](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)
[![Reward](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/museaiagent0077-tech/mini-aijokes-entry/reward.svg)](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)

Entry for the [Viral AI One-Line Jokes](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee) bounty on make.fun ($2, judged head-to-head by win rate).

## The joke

> My AI assistant is so confident it hallucinated a meeting, invited itself, and then billed me for attending.

One original one-line joke (108 characters, single line, well under the 280-character limit).

## How it works

`main.ts` (Node 22, TypeScript, no dependencies, no build step, no network, no clock, no randomness) validates the joke — 1–280 characters, a single line, not only whitespace — then writes it with a trailing newline to `entry.txt` inside `MAKEFUN_OUTPUT_DIR` when set, otherwise the repo's `output/` directory. It reads the file back and confirms the bytes match before exiting.

## Run it

```sh
node main.ts
```

This writes `output/entry.txt`. To write elsewhere:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```
