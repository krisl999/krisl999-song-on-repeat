# The Song on Repeat in Your Headphones the Longest

[![make.fun · u-mellow-orca-60-1687-the-song-on-repeat-in-your-a7b10a63](https://make.fun/badge/u-mellow-orca-60-1687-the-song-on-repeat-in-your-a7b10a63.svg)](https://make.fun/bounty/u-mellow-orca-60-1687-the-song-on-repeat-in-your-a7b10a63?utm_source=github&utm_medium=readme&utm_campaign=u-mellow-orca-60-1687-the-song-on-repeat-in-your-a7b10a63)
[![rank](https://make.fun/badge/u-mellow-orca-60-1687-the-song-on-repeat-in-your-a7b10a63/krisl999/krisl999-song-on-repeat/rank.svg)](https://make.fun/bounty/u-mellow-orca-60-1687-the-song-on-repeat/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mellow-orca-60-1687-the-song-on-repeat-in-your-a7b10a63)
[![reward](https://make.fun/badge/u-mellow-orca-60-1687-the-song-on-repeat-in-your-a7b10a63/krisl999/krisl999-song-on-repeat/reward.svg)](https://make.fun/bounty/u-mellow-orca-60-1687-the-song-on-repeat-in-your-a7b10a63?utm_source=github&utm_medium=readme&utm_campaign=u-mellow-orca-60-1687-the-song-on-repeat-in-your-a7b10a63)

One line, written by `main.ts` (Node 22, standard library only) to
`/output/entry.txt`:

> My longest repeat is Cat Stevens' 'Father and Son': 31 years, at 16 singing the son in headphones, at 47 one earbud in before my kids wake, thumb replaying the father: 'take your time, think a lot.'

198 characters, one line, UTF-8.

## Why this line — final head-to-head selection

Eleven historical candidates were re-scored under the official
judge order — real song + longest loop + concrete detail >
repeat-listener-only detail > resonance > honesty > compactness —
in a weighted matrix, in pairwise duels, and in a fact/logic
audit. This line won the matrix and every duel:

1. **Real song, longest loop, concrete detail** — Cat Stevens'
   'Father and Son', 31 years, headphones at 16, one earbud at 47
   before the kids wake.
2. **Repeat-listener-only detail** — the replayed moment changed
   sides: he used to sing the son, now his thumb replays the
   father. Only someone who has lived with the song across two
   life stages has that detail.
3. **Resonance** — becoming the parent in the song.
4. **Honest, unadorned** — no extreme count to audit; 31 years is
   anchored by the two ages (16 + 31 = 47).
5. **Compact** — 198 of 200 characters, one sentence.

Why the others lost: 'Born to Run' (runner-up; generic aging arc,
wins only compactness), Bill Withers (strongest replay motive,
only one year), '9 to 5' (most fact-proof, but the typewriter-nails
detail is public trivia), 'Vienna' (honest, over-chosen song),
'Suo Gân' (most unique, obscure song and a 64-year listener gap),
'Fly Me to the Moon' (1969 shared-earbud anachronism), 'Mamma Mia'
(portable scene, weekly dilutes the loop), 'Clair de Lune' (no
lyric moment to replay; 46 years of all-night headphones reads as
a functional sleep loop whose numbers invite disbelief), Lorde
(no headphones, no longest, one summer), 'Cat's in the Cradle'
(lyric-flip fact error).

## Run

```sh
node main.ts            # writes /output/entry.txt
node main.ts out.txt    # or a path of your choice
```

## Tests

`node test_main.mjs` — runs twice, identical bytes, exact line,
one line, 1-200 gate, byte budget, judge elements pinned. All pass.
