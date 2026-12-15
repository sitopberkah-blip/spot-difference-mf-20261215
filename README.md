# Twin Isles — Spot the Difference

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/c/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/sitopberkah-blip/spot-difference-mf-20261215/rank.svg)](https://make.fun/c/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/sitopberkah-blip/spot-difference-mf-20261215/reward.svg)](https://make.fun/c/best-spot-the-difference-game-20261215-0400)

An original spot-the-difference game, built for the
[make.fun best-spot-the-difference-game-20261215-0400](https://make.fun/c/best-spot-the-difference-game-20261215-0400)
bounty. Every scene exists twice — an Original and its Twin — and the Twin is
lying about a handful of details.

## The game

Five scenes, each drawn entirely in code on a canvas (no image files), with
**43 differences** in total:

- **Harbor at Dusk** (8) — lighthouse, sailboat, a dock cat and a fisherman
  under a purple-orange sky.
- **Pine Cabin Morning** (9) — a log cabin, a deer, a mailbox and snow-capped
  peaks.
- **Night Market** (8) — three stalls, string lights, paper lanterns and a
  noodle bowl losing its steam.
- **Beach Picnic** (9) — umbrella, birthday cake, a crab with one small claw
  and a kite.
- **Observatory Hill** (9) — a ringed planet, a comet, an owl and a very
  large telescope.

Differences are the classic kinds: a colour swapped, an object missing,
something extra, a sign re-lettered or flipped. Found differences get a teal
ring and a check on **both** pictures, the HUD counts how many are still
hidden, and a log names each find as you make it.

## Rules and scoring

- Click the differing spot in either picture to ring it: **+100 points**,
  multiplied by a streak bonus for quick consecutive finds (up to ×5).
- A wrong click costs **25 points**, breaks the streak, and shakes the board.
- **Three hints** per level (−50 points each) pulse a gold dashed ring around
  one unfound difference.
- Finishing a level pays a **time bonus** and awards up to **three stars**;
  progress and stars are saved on the device.
- **Relaxed mode** counts up with no pressure; **Timed mode** gives a real
  countdown — let it reach zero and the level is lost.
- A **magnifier lens** follows the mouse for close inspection, sounds are
  synthesized with WebAudio, and the win screen rains confetti.

## Controls

- **Mouse** — click a difference in either picture; hover with the magnifier on.
- **Arrow keys** — move the crosshair; **Enter** guesses at the crosshair.
- **H** — hint · **M** — magnifier · **R** — restart the level.

## Play it

Static files, no build step, no libraries, no network requests — open
`game/index.html` in desktop Chrome, or serve it locally:

```sh
node serve.ts
# open http://localhost:8080
```

## Screenshots

Real renders of this game's own code, staged deterministically with
`?shot=1|2|3|4` (the real rules, pre-played finds): the harbor mid-hunt with
three rings and five still hidden, the night market, the observatory, and a
three-star level-complete screen.

## Layout

- `game/index.html` — the whole game: page, styles, five canvas scenes,
  scoring, hints, magnifier, sound and screenshot staging.
- `screenshots/` — four staged renders (JPEG, each under the size cap).
- `main.ts` — hands the entry in: copies `game/` + `screenshots/` to the
  output directory and writes `dossier.json` via `vendor/makefun-game.ts`.
- `vendor/makefun-game.ts` — the kit's library, unchanged.
- `serve.ts` — a tiny local static server for play-testing.

MIT licensed.
