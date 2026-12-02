# Architecture

The current build is deliberately self-contained:

- **HTML** defines the HUD, canvas, element selectors, action buttons, and start/pause overlay.
- **CSS** provides the responsive neon interface and pixelated canvas presentation.
- **Canvas 2D** draws the arena, player, targets, projectiles, particles, and hazards.
- **JavaScript** owns input, game state, animation timing, combat, scoring, level transitions, and restart behavior.

There are no runtime dependencies, build steps, remote assets, or server requirements. The single-file approach makes the game easy to open locally or host as a static site.
