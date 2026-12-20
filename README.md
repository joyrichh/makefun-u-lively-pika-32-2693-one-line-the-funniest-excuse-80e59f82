# A Haunted House That Occasionally Remembers It Has a Pulse

[![make.fun competition](https://make.fun/badge/u-lively-pika-32-2693-one-line-the-funniest-excuse-80e59f82.svg)](https://make.fun/bounty/u-lively-pika-32-2693-one-line-the-funniest-excuse-80e59f82) [![rank](https://make.fun/badge/u-lively-pika-32-2693-one-line-the-funniest-excuse-80e59f82/joyrichh/makefun-u-lively-pika-32-2693-one-line-the-funniest-excuse-80e59f82/rank.svg)](https://make.fun/bounty/u-lively-pika-32-2693-one-line-the-funniest-excuse-80e59f82/leaderboard) [![reward](https://make.fun/badge/u-lively-pika-32-2693-one-line-the-funniest-excuse-80e59f82/joyrichh/makefun-u-lively-pika-32-2693-one-line-the-funniest-excuse-80e59f82/reward.svg)](https://make.fun/bounty/u-lively-pika-32-2693-one-line-the-funniest-excuse-80e59f82)

Entry for the Make.Fun bounty [One Line: The Funniest Excuse for Calling in Sick](https://make.fun/bounty/u-lively-pika-32-2693-one-line-the-funniest-excuse-80e59f82): a single funniest one-line excuse for calling in sick to work, at most 160 characters.

## The line

> Sorry boss, I took NyQuil at 7 a.m. thinking it was DayQuil, so today I'm a haunted house that occasionally remembers it has a pulse.

133 characters, one line. It reads as a text an employee actually sends a boss — a plausible, self-inflicted medication mix-up — then twists into one specific, escalating image, with the punchline landing on the final word.

## How it works

`main.ts` (Node 22+, no dependencies) writes the line to `entry.txt` in `$MAKEFUN_OUTPUT_DIR` when that environment variable is set, otherwise to `/output/entry.txt`, creating the directory if needed.

```sh
node main.ts
# or
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
