# Mission Control

Space and Earth learning games that work offline after the first load.

- **index.html**: Mission Control home screen and the grown-ups page (press and hold the button).
- **globe.html**: Globe Hunt.
- **word.html**: Word Scope (spelling).
- **capsule.html**: the capsule machine and Space Album (real-fact cards).
- **fuel.html**: Rocket Fuel (math).
- **rover.html**: Mars Rover (logic and planning).
- **shared.js / shared.css**: the shared ticket wallet, voice, sounds and look.
- **pics.js / art.js / cards.js / rockets.js**: the pictures, fact cards and rocket designs.

## Updating

1. Upload the changed files to the repo (Add file → Upload files) and commit.
2. Raise the version in `sw.js` (for example `mission-control-v2` → `mission-control-v3`) and upload it too.
3. On the iPad, on Wi-Fi: open the app, close it completely, and open it again.

Saved progress (tickets, unlocks, levels, cards) lives on the iPad and is kept through updates.
