# Saffron Coastline — Golden-Hour Archipelago Flight

[![make.fun · best-flight-game-20261220-1200](https://make.fun/badge/best-flight-game-20261220-1200.svg)](https://make.fun/bounty/best-flight-game-20261220-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)
[![rank](https://make.fun/badge/best-flight-game-20261220-1200/Sandyx99/saffron-coastline-flight/rank.svg)](https://make.fun/bounty/best-flight-game-20261220-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)
[![reward](https://make.fun/badge/best-flight-game-20261220-1200/Sandyx99/saffron-coastline-flight/reward.svg)](https://make.fun/bounty/best-flight-game-20261220-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)

A cinematic flight game over a golden-hour archipelago, drawn entirely in
canvas 2D pseudo-3D from one self-contained `game/index.html` — no assets,
no libraries, no network requests. Thread glowing rings around a smoking
volcano, follow a lighthouse beam through dawn fog, drop mail over a harbour
city of amber windows, and trap aboard an aircraft carrier at dusk.

## What's inside

- **12 story missions** — rings, mail delivery, photo survey, mesa rescue,
  fjord race against your ghost best time, thunderstorm storm-run, and a
  carrier qualification — each with briefing, objective tracker, reward
  credits and unlock progression saved to `localStorage` (3 save slots).
- **5 aircraft** — Kestrel prop trainer, Albatross seaplane, Viper light
  jet, Mule bush plane, Comet glider racer — distinct speed / agility /
  fuel / armor stats and hand-drawn silhouettes, bought in the hangar,
  plus 4 upgrade lines (engine, wings, fuel tank, armor, 5 levels each).
- **6 named islands** — Emberfall Isle (volcano, lava rivulet, smoke
  plume), Lantern Rock (rotating lighthouse beam), Port Saffron (lit city
  windows, harbour cranes), Terrace Isles, Mesa del Sol, Pinefjord (snow
  cap, waterfall, pines).
- **4 weather fronts** — clear golden, coastal rain, thunderstorm with
  lightning, dawn fog — with wind, gusts and turbulence that push the plane.
- **4 day phases** — dawn, noon, golden hour, dusk/night with stars,
  moon, city and runway lights.
- **3 cameras** — chase, cockpit with lit attitude indicator / altimeter /
  airspeed / heading / VSI / fuel / RPM gauges, and tower flyby.
- **Real flight model** — throttle, pitch, banked turns, stall warning and
  buffet, flaps, landing gear, fuel burn, hull damage from hard impacts
  and water, wind drift.
- **40 target rings**, **3 runways + 1 carrier deck** with approach/PAPI
  lights, arrestor wires, and touchdown scoring (sink rate, alignment,
  speed) graded S / A / B / C with bonus credits.
- **Living world** — sun-glitter ocean, layered parallax clouds, boats
  with wakes, birds, spray/smoke/rain/spark particles, radio chatter
  ticker, minimap with islands/runways/targets, WebAudio engine + wind +
  chime sounds, pause, help overlay, title and rescue screens.

## Controls

| Key | Action |
|---|---|
| W / S or ↑ / ↓ | Pitch |
| A / D or ← / → | Bank and turn |
| Shift / R, Ctrl / F | Throttle up / down |
| Space | Flaps · drop mail pod · take photo |
| G | Landing gear |
| C | Chase / cockpit / tower camera |
| M | Big minimap |
| T | Mouse steer on/off |
| P / Esc | Pause |
| H | Help |
| Enter | Confirm / fly next mission |

## Run it

```bash
node serve.ts        # then open http://localhost:8080
```

Build the submission dossier:

```bash
MAKEFUN_OUTPUT_DIR=out node main.ts
```

Screenshot poses (deterministic scenes): `?shot=cover`, `?shot=cockpit`,
`?shot=carrier`, `?shot=hangar`.
