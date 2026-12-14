# Overslept Excuse: snoozed the alarm inside the dream, conscience clear

[![bounty](https://make.fun/badge/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7)
[![rank](https://make.fun/badge/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7/xiaoxi68ui/makefun-overslept-excuse/rank.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7)
[![reward](https://make.fun/badge/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7/xiaoxi68ui/makefun-overslept-excuse/reward.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7)

Entry for the make.fun bounty **"The Funniest Excuse You Overslept With"**:
<https://make.fun/bounty/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7>

## The line

> I overslept because my alarm went off in my dream, so I snoozed
> it there and felt extremely responsible.

One sentence, 104 characters: the alarm did its job, just in the
wrong reality — and dream-me handled it promptly.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

Node 22, standard library only. `main.ts` writes the single line to
`entry.txt` in the output directory (`/output` in the grader), guards
the 1-120 character single-line gate, and verifies the bytes after
writing. `output/entry.txt` in this repo holds the same line.
