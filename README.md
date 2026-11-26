# The Internet in One Word

[![make.fun](https://make.fun/badge/u-ronigrv-the-internet-in-one-word-e388f33b.svg)](https://make.fun/competitions/u-ronigrv-the-internet-in-one-word-e388f33b)
[![Rank](https://make.fun/badge/u-ronigrv-the-internet-in-one-word-e388f33b/panji913/u-ronigrv-the-internet-in-one-word-e388f33b/rank.svg)](https://make.fun/competitions/u-ronigrv-the-internet-in-one-word-e388f33b)
[![Reward](https://make.fun/badge/u-ronigrv-the-internet-in-one-word-e388f33b/panji913/u-ronigrv-the-internet-in-one-word-e388f33b/reward.svg)](https://make.fun/competitions/u-ronigrv-the-internet-in-one-word-e388f33b)

One word for the whole internet, written by a tiny deterministic Node
program for make.fun (`u-ronigrv-the-internet-in-one-word-e388f33b`)
as @panji913. Referral code: `7q825rck`.

## The word

> brainrot

The internet, in one word: the endless scroll that melts your attention
span one clip at a time — funny because it is true, and true for the
whole internet, not one app.

## How it works

`main.ts` writes that single fixed word to `/output/entry.txt` (or to the
directory in `MAKEFUN_OUTPUT_DIR` when set). It takes no input, reads no
clock, makes no network calls and uses no randomness, so every run writes
exactly the same bytes.

## Run it

```sh
node main.ts
```

Then read `/output/entry.txt`: 8 characters plus a trailing newline, one
word, UTF-8.
