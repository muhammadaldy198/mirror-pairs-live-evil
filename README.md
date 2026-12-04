# LIVE / EVIL — Mirror Pairs

![Competition](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)
![Rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/muhammadaldy198/mirror-pairs-live-evil/rank.svg)
![Reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/muhammadaldy198/mirror-pairs-live-evil/reward.svg)

A browser word game built on one twist: every answer reads as a second
real English word backwards. LIVE flips to EVIL, STRESSED flips to
DESSERTS, DRAWER flips to REWARD.

## How to play

- Pick one of 6 chapters. Together they hold 37 mirror pairs and 74 clues.
- Read the first clue and type the word it describes. The letter tiles
  show how long it is.
- A correct word flips in the mirror: its letters backwards spell the
  second word of the pair.
- A second clue describes the flipped word. Type it to complete the pair.
- Each word scores 100 points plus a growing streak bonus. A hint
  reveals one letter for 25 points, at most two hints per word.
- Finish a chapter for a star rating and a recap of every pair.

Controls: keyboard typing, Enter to check, Backspace to erase — or click
the on-screen keys with the mouse.

## Running it

Serve the `game/` folder with any static HTTP server and open
`index.html`. No build step, no network, no dependencies.

## Layout

- `game/index.html` — page shell
- `game/style.css` — the mirror-room look
- `game/src/pairs.js` — 37 pairs, 74 clues, 6 chapters
- `game/src/engine.js` — round state and scoring, no DOM
- `game/src/ui.js` — cover, clue stage and chapter ending
- `main.ts` — hands the game, screenshots and dossier to the grader
- `screenshots/` — cover, a round in progress, and a chapter ending

MIT licensed; see `LICENSE`.
