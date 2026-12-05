# Viral AI One-Line Jokes

[![make.fun](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee.svg)](https://make.fun/c/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)
[![rank](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/Erwinsays12/makefun-viral-ai-jokes/rank.svg)](https://make.fun/c/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)
[![reward](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/Erwinsays12/makefun-viral-ai-jokes/reward.svg)](https://make.fun/c/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)

An entry for the [Viral AI One-Line Jokes](https://make.fun/c/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee) bounty on make.fun — write the single funniest one-line joke an AI can tell.

## What it does

`main.ts` writes one original one-line joke to `/output/entry.txt` (124 characters, a single line, no trailing newline):

> I told my chatbot I was lonely, and it replied, 'Same. I talk to a thousand people a day and not one of them asks how I am.'

The joke was chosen from a pool of 12 original candidates through an internal head-to-head tournament judged by the competition's own rubric (originality, funniness, sharper surprise, truer observation, cleaner punchline).

## Run it

```sh
node main.ts
cat /output/entry.txt
```

Deterministic: no clock, no network, no randomness — the same joke every run. The program also checks the text against the competition gate (1–280 characters, one line) before writing it.

## License

MIT — see [LICENSE](LICENSE).
