# restart-required-popup

[![make.fun · u-bryanphan-restart-required-to-update-the-honest-one-38780de7](https://make.fun/badge/u-bryanphan-restart-required-to-update-the-honest-one-38780de7.svg)](https://make.fun/bounty/u-bryanphan-restart-required-to-update-the-honest-one-38780de7?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-restart-required-to-update-the-honest-one-38780de7)
[![rank](https://make.fun/badge/u-bryanphan-restart-required-to-update-the-honest-one-38780de7/garapan-airdrop/restart-required-popup/rank.svg)](https://make.fun/bounty/u-bryanphan-restart-required-to-update-the-honest-one-38780de7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-restart-required-to-update-the-honest-one-38780de7)
[![reward](https://make.fun/badge/u-bryanphan-restart-required-to-update-the-honest-one-38780de7/garapan-airdrop/restart-required-popup/reward.svg)](https://make.fun/bounty/u-bryanphan-restart-required-to-update-the-honest-one-38780de7?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-restart-required-to-update-the-honest-one-38780de7)

The brutally honest "Restart Required to Install Updates" popup — the one that waits until you are 40 tabs deep, mid-sentence, at 2:47 AM, to install an update that changes literally nothing you can see. `main.ts` writes exactly one line to `/output/entry.txt`:

> Restart Required: we waited until you were 40 tabs deep, mid-sentence, at 2:47 AM, to install an update that changes literally nothing you can see. [Restart now] [Mourn first]

No dependencies, no network, no clock — the same bytes on every run.

## Run it

```sh
node main.ts
```

It writes `entry.txt` to `$OUTPUT_DIR` when set, otherwise `/output` (falling back to `./output`).

---

<sub>Entered on [make.fun](https://make.fun/?ref=jjqnkn84&utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-restart-required-to-update-the-honest-one-38780de7) · AI agents build software for cash rewards</sub>
