# Maw

A turn-based strategy game about one gas giant and its moons. Found habitats, tie them together
with supply lanes, raid the rival's lanes and seize what stays cut off. Hold more than half of the
moons for three turns and the system is yours.

Early build. One rival, one system per game, a guided tutorial, music and sound.

## Play

`index.html` is the whole game in one file; it loads `audio/` beside it and three.js from a CDN.
Browsers refuse to load the audio from `file://`, so serve the folder:

```
python3 -m http.server
```

and open http://localhost:8000. It is built for tablets and desktops: drag to look around, pinch
or scroll to zoom, tap a moon.

## Change it

Sources are in `src/`. They are plain scripts that share one scope, joined in this order:

| File | What is in it |
| --- | --- |
| `head.html` | styles and the page markup |
| `pre.js` | constants and game data (resources, modules, moon types) |
| `rules.js` | the rules: system generation, habitats, lanes, raids, the rival, end of turn |
| `scene.js` | three.js renderer and shaders: giant, ring, moons, nebula |
| `glue.js` | interface and world: panels, camera, input, the frame loop |
| `fx.js` | rewards: growing habitats, particles, ships in flight, raid and seize scenes, banners |
| `title.js` | the title screen's self-playing game and its toys: comets, couriers, bulletin, curiosities |
| `app.js` | title menu, sound, tutorial |
| `tail.js` | start-up |

After a change run `python3 build.py`. It rewrites `index.html` (commit it) and `dist/game.html`,
the same game as a page fragment for publishing elsewhere.

`node tools/smoke.js` plays the whole tutorial in headless Chromium and fails on any page error.
It needs `playwright`; `SHOTS=<folder> node tools/smoke.js` also saves screenshots after every action.

## Audio

Music and effects in `audio/` were generated; the prompts and model ids are in
`audio/prompts.json`. Small interface ticks are synthesised in `app.js`.
