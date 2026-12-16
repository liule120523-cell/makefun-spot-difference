# makefun-spot-difference

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/liule120523-cell/makefun-spot-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/liule120523-cell/makefun-spot-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

**Twice Upon a Postcard** is a complete, original spot-the-difference game
for the desktop browser. Three hand-painted postcards — a harbour at first
light, a market lane under a clock tower, and an observatory hill at night —
each appear twice, side by side, almost identical. Somewhere between the
twins hide 10, 11 and 12 differences: a gull that wasn't there, a cat that
changed its coat, a clock telling a different time, a moon that lost a
slice. Click a difference on **either** picture and both twins get ringed
in coral with a tick, while the HUD counts how many you have found and how
many remain.

![Harbor Morning, four differences ringed, six still hiding](screenshots/2-play.jpg)

## How to play

| Input | Action |
| --- | --- |
| Click either picture | Circle a difference (both panels get marked) |
| Mouse hover | A faint mirror ring shows the same spot on the twin |
| H or Hint button | A gold ring circles one remaining difference (3 per postcard, −50) |
| ← ↑ ↓ → then Enter | Move the keyboard reticle and click with it (Shift = faster) |
| R | Restart the postcard |
| 1 / 2 / 3, Enter | Pick a postcard / next postcard |
| Esc | Back to the postcard picker |
| M | Sound on/off |

- **Scoring:** +100 per difference, −25 per wrong click, −50 per hint, plus
  a time bonus for finishing quickly. Finish a postcard to earn up to
  three stars; your best time per postcard is remembered in the browser.
- **No dead ends:** clicking an already-ringed difference never counts as a
  mistake, and hints always point at a difference you have not found yet.
- **All art is code:** every house, boat, cat, owl and toadstool is drawn
  with canvas paths at runtime — no images, no fonts, no network requests.
  The two panels are painted by the same code, so the only differences are
  the deliberate ones. Sound effects are synthesized with WebAudio.

## Run it

Serve the static game locally (Node 22+, no dependencies, no build step):

```sh
node serve.ts        # then open http://localhost:8080
```

Hand the entry in the make.fun way — copies `game/` and `screenshots/` to
the output directory and writes `dossier.json`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Screenshots are staged through the game itself (`?shot=start|play|hint|end`),
each a real render of a genuine game state.

## Layout

- `game/index.html`, `game/style.css` — the page shell (1280×720 stage)
- `game/src/scenes.js` — the three postcards and their difference lists
- `game/src/art.js` — shared canvas painting helpers
- `game/src/state.js` — rules: found/mistakes/hints/timing/score
- `game/src/render.js` — HUD, twin panels, rings, menu and win card
- `game/src/main.js` — input (mouse + keyboard) and the render loop
- `game/src/audio.js` — synthesized sound effects
- `game/src/shots.js` — screenshot staging
- `main.ts`, `serve.ts`, `vendor/makefun-game.ts` — make.fun kit plumbing

MIT licensed; see `LICENSE`.
