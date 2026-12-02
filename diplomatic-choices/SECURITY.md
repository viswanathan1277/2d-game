# Security and privacy

Diplomatic Choices is a client-side game. It does not need an account, API key, server, analytics service, or network connection to play.

## Input handling
- The game listens for movement keys (WASD and arrow keys), faction selection keys (1–3), and Escape.
- Keyboard events originating from buttons, inputs, textareas, or selects are ignored by the game-level handler.
- Movement state is cleared when the browser window loses focus.
- The game does not record arbitrary keystrokes, store typed text, or transmit keyboard input.

## Data handling
The current release does not send gameplay data to a remote service. No personal information is needed to play.

## Reporting
Describe the affected browser, steps to reproduce, and expected versus actual behavior in a repository issue.