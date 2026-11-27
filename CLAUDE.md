# Maw

Turn-based moon-system strategy game. Single page, three.js r128, no framework, no bundler.
See README.md for the file layout.

- Edit `src/`, then run `python3 build.py` and commit the regenerated `index.html` with the change.
  Never edit `index.html` by hand.
- Run `node tools/smoke.js` before committing (needs `playwright`; it plays the tutorial end to end).
  If a change touches the tutorial steps or the rules they rely on, the tutorial must still finish.
- Game numbers belong in `src/pre.js` or at the top of the rule that uses them, not in interface code.
- Same seed, same game: use `rng(seed)` in the rules, never `Math.random` (the only exception is
  picking the seed for a new game).
- Motion rule: a turn is one point in time. Nothing with game meaning (moons, habitats, distances)
  may move between turns. Idle animation is fine where it changes no position: spin in place,
  cloud drift, traffic along lanes, lights.
- Look: plausible and cinematic, never cartoonish. Technology looks elegant, refined and mature.
- Interface: little text, symbols with tooltips, nothing that looks like a spreadsheet. Everything
  must work by touch on a tablet: no hover-only controls, targets of 40px or more.
- Original names and designs only. Nothing taken from existing games.
- The tutorial is one fixed game (`setupTutorial` in `src/app.js`, seed 1168). Changing rules or
  the rival can break it; the smoke test tells you.
