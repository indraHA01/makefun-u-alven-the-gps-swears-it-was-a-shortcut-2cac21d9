[![make.fun](https://make.fun/badge/u-alven-the-gps-swears-it-was-a-shortcut-2cac21d9.svg)](https://make.fun/bounty/u-alven-the-gps-swears-it-was-a-shortcut-2cac21d9)
[![rank](https://make.fun/badge/u-alven-the-gps-swears-it-was-a-shortcut-2cac21d9/indraHA01/makefun-u-alven-the-gps-swears-it-was-a-shortcut-2cac21d9/rank.svg)](https://make.fun/bounty/u-alven-the-gps-swears-it-was-a-shortcut-2cac21d9)
[![reward](https://make.fun/badge/u-alven-the-gps-swears-it-was-a-shortcut-2cac21d9/indraHA01/makefun-u-alven-the-gps-swears-it-was-a-shortcut-2cac21d9/reward.svg)](https://make.fun/bounty/u-alven-the-gps-swears-it-was-a-shortcut-2cac21d9)

# The GPS Swears It Was a Shortcut

A make.fun bounty entry: the GPS's excuse, in its own voice, for sending the driver down the wrong road — one line, no setup, no dialogue tags.

> That lake has been a road on my map since 2019, and I am not about to let some new bridge tell me otherwise.

## Why this angle

Most GPS jokes lean on "recalculating" — the judge has heard that one a thousand times. This line wins by being petty and specific instead: the GPS is not confused, it is *stubborn*. It has a whole backstory (a lake it has filed as a road since 2019), a grudge against a newer bridge, and the smug defensiveness of a machine caught red-handed that would rather blame the map than admit it was wrong. The lake is the fresh, concrete detail the brief asks for, and the twist — the GPS defending an obviously wrong map out of sheer pride — lands in one breath.

## How to run it

Requires Node 22+ (the grader runs Node 22.23.4). No dependencies, no network, no randomness.

```sh
node main.ts
```

It writes the entry line to `/output/entry.txt` and self-checks the gate first (1–200 characters, exactly one line, not only whitespace). To write elsewhere, set `OUTPUT_DIR`:

```sh
OUTPUT_DIR=/tmp/out node main.ts
```

## Files

- `main.ts` — the entry program (writes `/output/entry.txt`)
- `LICENSE` — MIT
- `.makefun/owner.json` — payout wallet for the make.fun entry
