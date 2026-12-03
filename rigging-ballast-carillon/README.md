# Rigging-Ballast Carillon

A medium-difficulty, two-level logic game set aboard a sunken galleon. Strike tuned bells in the correct three-note order to open acoustic gates while avoiding cannon ballast dragged by rotating gravity.

## Run
Open `index.html` in a modern browser. The game is standalone: no build step, server, external assets, or dependencies are required.

## Controls
- Move: WASD or arrow keys (one deck tile per press)
- Select bell: keys 1–4 or the bell buttons
- Strike selected bell: E, Space, or the Strike button
- Click a bell on the deck to select it; if close enough, the click also strikes it
- Pause / resume: Escape or Pause
- Restart: Restart, then confirm

## Levels
1. **Training Hold:** ring C–E–G to open one acoustic gate.
2. **Split-Lane Galleon:** ring C–G–B in the upper lane and E–G–B in the lower lane to open both gates.

Every movement or successful strike counts as one action. On each fifth action, gravity rotates 90 degrees clockwise and cannon ballast shifts. Ballast collisions reduce hull integrity. The timer and three hull points must last until the gates open.

## Project
The game is implemented in a single HTML5 Canvas/JavaScript page with DOM controls and HUD feedback. See `docs/` for puzzle rules and manual testing.