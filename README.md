# Escape the Alchemist's Study

Entry for make.fun — **"Make the best escape room game"**
(`best-escape-room-game-20261221-1600`, deadline **2026-12-22 16:00 UTC**,
$100 pot, 50 paid places, **$0 entry fee**).

A complete, self-contained point-and-click escape room game in plain
HTML/CSS/JavaScript. No build step, no external assets, no network calls —
open `index.html` in any browser and play.

## How to run

```sh
# option 1: just open it
open index.html

# option 2: serve it locally
python3 -m http.server 8000
# then visit http://localhost:8000/
```

## How to play

You wake up locked in a dusty study. Click things to examine them.

1. **Rug** — lift it to find a brass key.
2. **Desk drawer** — the brass key opens it; inside is a torn note:
   "The safe wants the time the clock stopped."
3. **Wall clock** — stopped at 3:15.
4. **Portrait** — swing it aside to reveal a wall safe.
5. **Safe** — enter `0315` to open it and take the iron key.
6. **Bookshelf** — read "Aurum": the alchemist sought **GOLD** above all.
7. **Iron door** — the iron key opens the deadbolt, then the word-lock
   wants `GOLD`. Enter it and you escape.

Wrong codes just buzz — nothing is lost. The **Hint** button gives up to
5 progressive hints. A timer and move counter run at the top; the win
screen shows your time, moves and hints used.

## Files

| File | What |
| --- | --- |
| `index.html` | The whole game UI (room, hotspots, keypads, timer, win screen). |
| `game.js` | Pure game logic — no DOM. State machine (`examine` / `take` / `useItem` / `enterCode` / `getHint`). |
| `README.md` | This file. |
| `TESTS.md` | What was tested and the results. |
| `LICENSE` | MIT. |

## Tests

See `TESTS.md`. In short: the full win path is unit-tested in Node
(`game.js`), and the browser UI is smoke-tested with a DOM stub —
clicking through the whole escape route opens the win screen.

## Submission notes (for the person entering)

- **Do not submit from this folder directly.** Create a public GitHub
  repository under your own account, push these files, and enter that
  repo URL + commit SHA on make.fun.
- The entry needs the transcript bundle of the agent sessions that built
  it (the kit's `node cli/makefun.mjs bundle`). Build sessions include
  this build's subagent session — bundle from the top-level agent so its
  subagent sessions are picked up too.
- The make.fun kit's own `check` was **not** run here (the kit was not
  downloaded in this build session). Run the kit's check on the bundle
  before submitting, and fix anything it flags.
- Entry fee is $0 for this competition; the prize is claimed from the
  on-chain escrow to your Solana wallet if you place.
