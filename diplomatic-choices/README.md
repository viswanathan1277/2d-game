# Diplomatic Choices

A single-screen 2D strategy game about negotiating resource and intelligence exchanges with three rival factions. Built with vanilla HTML5 Canvas, CSS, and JavaScript.

## Run
Open `index.html` in a modern browser. No build step or external dependencies are required.

## Controls
- Move the envoy: WASD or arrow keys
- Select Verdant / Forge / Tide: keys 1 / 2 / 3
- Select a delegate: walk into the delegate, click the delegate in the arena, or use the faction buttons
- Propose a trade: choose one item to offer and one to request, then click **Propose Trade**
- Pause / resume: Escape or Pause
- Restart: Restart, then confirm

## Trade rules
- **Verdant** wants Alloy and has Food to spare.
- **Forge** wants Food and has Alloy to spare.
- **Tide** wants Intelligence and has Medicine to spare.
- A successful trade exchanges one unit of each selected item and awards 100 influence.
- A rejected proposal costs 15 influence and 6 seconds. Faction preferences are shown when a delegate is selected.

## Levels
1. **Training Chamber:** complete three guided treaties in the instructed order.
2. **Contested Summit:** complete four accepted treaties while avoiding moving patrol drones. Collisions reduce reputation and time.

Each level has its own timer. The run ends if time or reputation reaches zero. The game includes victory, defeat, pause, and restart states.

## Implementation
The game uses a single HTML5 Canvas scene, keyboard and pointer input, circle-based sprite collision, DOM-based trade controls, and a HUD that tracks level, score, time, reputation, faction selection, and inventory.
