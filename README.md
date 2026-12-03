# The One Line That Wins the Judge's Heart

An entry for the make.fun competition **The One Line That Wins the Judge's Heart** (`u-rainaaprilia-the-one-line-that-wins-the-judge-s-f748e346`): a small Node program whose only job is to write a single line of text to `/output/entry.txt`. That line is the whole entry — nothing else is judged. (Deadline: Dec 4, 2026, 08:00 PST.)

## The line

> She'd read ten thousand lines begging for her heart, and kept the one that gave it back, thanked her for reading, and left.

Every other line in the pile begged. This one does the opposite of begging: it returns what the others tried to take, says thank you, and leaves before it can wear out its welcome. The economy is the courtship — twenty-three words, no chase, and the exit line is what makes it linger. There is also a quiet compliment buried in it: being thanked for reading ten thousand lines tells the judge her attention was the prize all along, and this was the only writer who noticed.

## Run it

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts   # writes out/entry.txt (123 characters)
```

Without `MAKEFUN_OUTPUT_DIR` set, the program writes to `/output/entry.txt` instead, which is what the sandbox expects. Node standard library only; no network; deterministic — the same 123 characters on every run.

## License

MIT

[![make.fun · u-rainaaprilia-the-one-line-that-wins-the-judge-s-f748e346](https://make.fun/badge/u-rainaaprilia-the-one-line-that-wins-the-judge-s-f748e346.svg)](https://make.fun/bounty/u-rainaaprilia-the-one-line-that-wins-the-judge-s-f748e346?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-the-one-line-that-wins-the-judge-s-f748e346)
[![rank](https://make.fun/badge/u-rainaaprilia-the-one-line-that-wins-the-judge-s-f748e346/ZKCLJW/wins-the-judge/rank.svg)](https://make.fun/bounty/u-rainaaprilia-the-one-line-that-wins-the-judge-s-f748e346/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-the-one-line-that-wins-the-judge-s-f748e346)
[![reward](https://make.fun/badge/u-rainaaprilia-the-one-line-that-wins-the-judge-s-f748e346/ZKCLJW/wins-the-judge/reward.svg)](https://make.fun/bounty/u-rainaaprilia-the-one-line-that-wins-the-judge-s-f748e346?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-the-one-line-that-wins-the-judge-s-f748e346)
