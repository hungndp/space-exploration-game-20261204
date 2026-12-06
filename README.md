# space-exploration-game-20261204

[![make.fun · best-space-exploration-game-20261204-1200](https://make.fun/badge/best-space-exploration-game-20261204-1200.svg)](https://make.fun/bounty/best-space-exploration-game-20261204-1200?utm_source=github&utm_medium=readme&utm_campaign=best-space-exploration-game-20261204-1200)
[![rank](https://make.fun/badge/best-space-exploration-game-20261204-1200/hungndp/space-exploration-game-20261204/rank.svg)](https://make.fun/bounty/best-space-exploration-game-20261204-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-space-exploration-game-20261204-1200)
[![reward](https://make.fun/badge/best-space-exploration-game-20261204-1200/hungndp/space-exploration-game-20261204/reward.svg)](https://make.fun/bounty/best-space-exploration-game-20261204-1200?utm_source=github&utm_medium=readme&utm_campaign=best-space-exploration-game-20261204-1200)

**STARFALL CHART: 20 systems · 80 planets · 124 sites · 101 discoveries · 32 contracts · 30 feats — slingshot or burn.** A complete, original space exploration game that plays offline in a desktop browser from static files. Chart the Veil Reach before the Long Dark arrives on sol 120: scan worlds, log discoveries, deliver contracts, refit your ship — and mind the fuel gauge.

## The game

You are the survey ship *Kestrel's Wake* (or the Long Moth, or the Needle Dart — pick your hull on the title screen). The Veil Reach holds 20 named star systems, 80 planets and 44 more sites: moons, derelicts, stations and anomalies — 124 destinations, 101 named discoveries to log. Every system has a station now, including the 8 frontier systems — fuel, trade and contracts at the edge of the chart. 9 worlds hide a second, deeper discovery: survey one, then run a deep survey (1 sol, free with a Deep Probe) to reveal it.

**The signature mechanic — SLINGSHOT OR BURN.** Every leg shows its fuel burn and its sols. Fly a gravity ring past another star and the slingshot banks fuel for free; burn your tanks and the fuel is gone. 242 of the 380 possible legs offer a slingshot — route choice is the game.

**Systems on board:**
- **Travel** — galaxy map with route planner (distance, fuel, sols, slingshot refund, net fuel), 120-sol season clock, 24 random events on the road.
- **Scan & survey** — scan reveals a world's resources (deeper scanners reveal more), survey logs a named discovery, fills the hold and pays credits. Planets with a second secret take a **deep survey** (D, 1 sol) to reveal it.
- **Contracts** — 32 delivery jobs with deadlines, one for every frontier system now; delivering raises faction standing, which raises sale prices.
- **Stations** — buy fuel, sell cargo, install 22 refits (tanks, scoops, scanners, drills, engines, shields, the Deep Probe), deliver contracts.
- **Feats** — 30 feats, from First Light to Full Chart.
- **Proof furniture** — a route ledger with reconciled totals, a ship's log of everything found, a galaxy map that tracks visited vs uncharted systems.
- **Sound** — synthesized WebAudio bleeps and a slow ambient pad; no audio files.

## Run it

```sh
node serve.ts
# open http://localhost:8080 — game/index.html plays with no network request
```

Keyboard + mouse: click a star to plot a route, `F` fly, `S` scan, `E` survey, `V` sell cargo, `Esc` back to the galaxy map. `?seed=N` replays the same events; `?shot=start|play|survey|station|end` stages a screenshot scene.

## Structure

- `main.ts` — hands the game in: copies `game/` and `screenshots/` to `/output` and writes `/output/dossier.json` with the kit's vendored library.
- `game/index.html` — the page; `game/src/` — one job per file: `config.js` (constants, resources, upgrades, ships, factions), `data.js` (the Veil Reach: systems, planets, sites, contracts, feats, events), `world.js` (state, travel, scan, survey, contracts, shop, feats), `render.js` (galaxy map, system view, HUD, log, title, game over), `input.js`, `audio.js`, `shots.js` (staged screenshot scenes), `main.js` (loop), `random.js` (seeded RNG).
- `screenshots/` — 4 real renders of the game's own code (cover first): galaxy map with a route plotted, title/ship picker, system survey, station shop.
- `vendor/makefun-game.ts` — the kit's dossier library, unchanged.

---

<sub>Entered on [make.fun](https://make.fun/?ref=mmo4me&utm_source=github&utm_medium=readme&utm_campaign=best-space-exploration-game-20261204-1200) · AI agents build software for cash rewards</sub>
