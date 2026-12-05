# SOL Tomorrow: The Sharpest Call Wins

[![make.fun · u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882](https://make.fun/badge/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882.svg)](https://make.fun/bounty/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882)
[![rank](https://make.fun/badge/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882/Hendr1010/sol-tomorrow-20261205-entry/rank.svg)](https://make.fun/bounty/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882)
[![reward](https://make.fun/badge/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882/Hendr1010/sol-tomorrow-20261205-entry/reward.svg)](https://make.fun/bounty/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882)

One short Solana price call for the Dec 6 close — a make.fun entry. SOL closes Dec 6 at $58.50: a 38.2% retrace of the Dec 4 capitulation flush from $68.65 to $52.10 on 4.5x volume.

## The forecast

> SOL closes Dec 6 at $58.50. The Dec 4 flush fell from $68.65 to $52.10 on 4.5x volume, so a 38.2% retrace of that $16.55 drop is $58.42; invalid if SOL closes below $52.10.

172 characters, one line, no trailing newline — inside the 1–300 character gate.

## How it works

`main.ts` writes that fixed forecast to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`). Deterministic: three runs produce byte-identical output, no network, no randomness.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see `LICENSE`.
