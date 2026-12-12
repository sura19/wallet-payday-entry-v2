# Your Wallet the Day After Payday: One Honest Line — entry v2

[![make.fun · u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22](https://make.fun/badge/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22.svg)](https://make.fun/bounty/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22)
[![rank](https://make.fun/badge/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22/sura19/wallet-payday-entry-v2/rank.svg)](https://make.fun/bounty/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22)
[![reward](https://make.fun/badge/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22/sura19/wallet-payday-entry-v2/reward.svg)](https://make.fun/bounty/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22)

Second entry for the make.fun bounty "Your Wallet the Day After Payday: One
Honest Line". The first version was warm (a fan promised to Grandma) and
scored like it, so this one goes for the laugh: the electricity bill leaves
the wallet with $9, the bank charges it $12 for having $9, and the wallet
ends up negative — a state it did not know a wallet could be in.

## How it works

`main.ts` (Node 22, standard library only) holds the one line, checks it
against the competition gate (1–200 characters, single line, printable
ASCII), writes it exactly — no trailing newline — to `entry.txt` in
`MAKEFUN_OUTPUT_DIR` (falling back to `/output`), then reads the file back
and demands byte-for-byte equality before exiting.

## The line

> The electricity bill left me $9 after payday. Then the bank charged me $12 for having $9. I am now negative, which even I didn't know a wallet could be.

152 characters.
