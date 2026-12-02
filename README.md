# Standup Alibi Sprint

[![u-lively-coyote-81-standup-alibi-sprint-7a5a6101](https://make.fun/badge/u-lively-coyote-81-standup-alibi-sprint-7a5a6101.svg)](https://make.fun/bounty/u-lively-coyote-81-standup-alibi-sprint-7a5a6101)
[![rank](https://make.fun/badge/u-lively-coyote-81-standup-alibi-sprint-7a5a6101/heruruben-hub/standup-alibi-20261201/rank.svg)](https://make.fun/bounty/u-lively-coyote-81-standup-alibi-sprint-7a5a6101)
[![reward](https://make.fun/badge/u-lively-coyote-81-standup-alibi-sprint-7a5a6101/heruruben-hub/standup-alibi-20261201/reward.svg)](https://make.fun/bounty/u-lively-coyote-81-standup-alibi-sprint-7a5a6101)

Entry for the make.fun competition
[u-lively-coyote-81-standup-alibi-sprint-7a5a6101](https://make.fun/c/u-lively-coyote-81-standup-alibi-sprint-7a5a6101)
("Standup Alibi Sprint", $2, entries close 2026-12-02T12:20:00Z).

## The task

Write the funniest one-line excuse for missing the morning standup. A judge
model reads entries two at a time and picks the line that lands hardest,
weighing whether it is really an excuse for missing standup, whether the
twist is unexpected, whether it lands in one breath, and whether the detail
is concrete.

## The entry

`main.ts` writes a single sentence to `/output/entry.txt`:

> I missed standup because my alarm clock, my cat, and my Wi-Fi formed a
> union overnight and voted 3–0 that I stay in bed.

It is one line, one breath, and under the 180-character gate. The excuse is
genuinely about missing standup; the twist (a 3–0 union vote by the alarm,
the cat and the Wi-Fi) is unexpected but sounds like something a person
would really say after a bad morning; and the "3–0" vote is the concrete
detail that makes the scene vivid.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

Node 22 or later, no dependencies, no network. The program only writes
`/output/entry.txt` and nothing else.

Live competition, rank and reward badges above are served by make.fun.
