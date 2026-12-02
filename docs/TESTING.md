# Manual test checklist

Run the game in a modern desktop or mobile browser and verify:

- [ ] The start overlay appears and the game starts.
- [ ] WASD and arrow keys move the player within the arena.
- [ ] Keys 1, 2, and 3 update the selected element in the HUD.
- [ ] Space and pointer/touch input fire a projectile.
- [ ] Matching a target's element destroys it and increases score.
- [ ] A mismatched attack does not destroy the target and reduces score.
- [ ] Destroying six cores opens the Level 2 entry overlay.
- [ ] Level 2 hazards can reduce player energy.
- [ ] Destroying eight Level 2 cores displays the victory state.
- [ ] Losing all energy or reaching zero time displays the defeat state.
- [ ] Pause, resume, and restart work as expected.
- [ ] The HUD and controls remain usable at a narrow viewport width.

This is a manual checklist; no automated test runner is configured.
