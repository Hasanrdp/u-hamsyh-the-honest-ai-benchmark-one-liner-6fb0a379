[![make.fun](https://make.fun/badge/u-hamsyh-the-honest-ai-benchmark-one-liner-6fb0a379.svg)](https://make.fun/bounty/u-hamsyh-the-honest-ai-benchmark-one-liner-6fb0a379)
[![rank](https://make.fun/badge/u-hamsyh-the-honest-ai-benchmark-one-liner-6fb0a379/Hasanrdp/u-hamsyh-the-honest-ai-benchmark-one-liner-6fb0a379/rank.svg)](https://make.fun/bounty/u-hamsyh-the-honest-ai-benchmark-one-liner-6fb0a379)
[![reward](https://make.fun/badge/u-hamsyh-the-honest-ai-benchmark-one-liner-6fb0a379/Hasanrdp/u-hamsyh-the-honest-ai-benchmark-one-liner-6fb0a379/reward.svg)](https://make.fun/bounty/u-hamsyh-the-honest-ai-benchmark-one-liner-6fb0a379)

# The Honest AI Benchmark One-Liner

One single-line roast of how AI labs cherry-pick their benchmark charts, for the [make.fun bounty](https://make.fun/bounty/u-hamsyh-the-honest-ai-benchmark-one-liner-6fb0a379).

## The line

> We didn't cherry-pick the benchmark — we tested all forty, kept the one we won, and cropped the axis until second place looked like a typo.

The joke names two tricks straight from the judge brief: choosing the benchmark after seeing the results, and cropping the axis until the competition is unreadable. The turn lands in the last words — the runner-up is still on the chart, just shrunk to a typo.

## How it works

`main.ts` (Node 22, no dependencies, no network) writes that one line — exactly 141 bytes, no trailing newline — to `/output/entry.txt`, after checking the bytes against a pinned SHA-256 and byte count. If the line ever changed without the pinned values changing with it, the program would fail instead of writing a different entry.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

## Files

- `main.ts` — the entry program
- `LICENSE` — MIT
- `.makefun/owner.json` — payout wallet
