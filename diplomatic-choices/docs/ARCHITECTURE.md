# Architecture overview

Diplomatic Choices is a dependency-free browser application.

- HTML provides the HUD, trade form, faction buttons, status log, and overlays.
- CSS provides the responsive layout and visual theme.
- Canvas 2D draws the arena, delegates, envoy, grid, and patrol drones.
- JavaScript owns game state, trade validation, movement, collision checks, timer, and level transitions.

The implementation is kept in `index.html` so it can be opened directly without a package manager or build step. A requestAnimationFrame loop updates movement and hazards, checks collisions, refreshes the HUD, and redraws the arena.