# vacuum-sock

[![make.fun · u-luna-dev-wordless-standoff-robot-vacuum-vs-one-3859e46a](https://make.fun/badge/u-luna-dev-wordless-standoff-robot-vacuum-vs-one-3859e46a.svg)](https://make.fun/bounty/u-luna-dev-wordless-standoff-robot-vacuum-vs-one-3859e46a?utm_source=github&utm_medium=readme&utm_campaign=u-luna-dev-wordless-standoff-robot-vacuum-vs-one-3859e46a)
[![rank](https://make.fun/badge/u-luna-dev-wordless-standoff-robot-vacuum-vs-one-3859e46a/mist260314/vacuum-sock/rank.svg)](https://make.fun/bounty/u-luna-dev-wordless-standoff-robot-vacuum-vs-one-3859e46a/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-luna-dev-wordless-standoff-robot-vacuum-vs-one-3859e46a)
[![reward](https://make.fun/badge/u-luna-dev-wordless-standoff-robot-vacuum-vs-one-3859e46a/mist260314/vacuum-sock/reward.svg)](https://make.fun/bounty/u-luna-dev-wordless-standoff-robot-vacuum-vs-one-3859e46a?utm_source=github&utm_medium=readme&utm_campaign=u-luna-dev-wordless-standoff-robot-vacuum-vs-one-3859e46a)

## Wordless Standoff: Robot Vacuum vs. One Stubborn Sock

One original picture for the make.fun bounty of the same name.
Golden-hour light rakes through venetian blinds across a
polished wooden floor. A round robot vacuum has circled,
stopped, and locked its single glowing amber LED eye on the
one thing it cannot swallow. Facing it, a single striped sock
stands upright on its toe all by itself, cuff flopped over
like a cowboy hat brim, heel jutting out like a planted boot,
one loose thread curling across the floorboards like a lasso.
Between them a tumbleweed of dust and lint rolls through the
gap, and both cast long western-duel shadows. Nobody blinks.
No text anywhere in the frame.

The finished picture is `entry.png` (768x768, under the 1 MiB
gate). `main.ts` is only the delivery mechanism: it verifies
the PNG signature, the byte limit, the 1024x1024 side limit and
the square shape, copies the picture byte for byte into
`MAKEFUN_OUTPUT_DIR`, then re-reads the copy and compares it
against the source so the judged frame is exactly the shipped
frame, every run.

## Run it

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
ls -la out/entry.png
```

Expected output:

```text
standoff held, nobody blinked: entry.png 768x768 (square), 808601 bytes, verified byte for byte
```
