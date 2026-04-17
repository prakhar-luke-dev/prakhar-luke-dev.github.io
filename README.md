# prakhar-luke-dev.github.io — `battlefield1` branch

Alternate portfolio theme for **Prakhar Bhandari** — AI Systems Engineer.
Styled after Battlefield 1 "War Stories": muddy, smoke-and-embers, stencil typography, cinematic chapter intros. Single-page, zero-build.

**Live (when this branch is published)**: https://prakhar-luke-dev.github.io

## Branches

- `main` — Cowboy Bebop theme (currently published)
- `battlefield1` — this theme; switch Pages source to make it live

To switch: repo Settings → Pages → Branch → `battlefield1` → Save.

## Structure

```
index.html     — six dossiers: Operator, Diary, Deployments, Honors, Loadout, Communiqué
styles.css     — BF1 palette, stencil type, dog tags, medals, condition bars
script.js      — ember canvas, intro loader, parallax tank, screen shake, radio toggle
assets/
├── images/hero-tank.jpg   — Mark I tank in smoke (local copy of user's f17.jpg)
├── favicon.svg
└── audio/ambience.mp3     — (optional, user-supplied royalty-free WWI ambience)
resume/        — résumé PDF, linked from Communiqué
```

## Local preview

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Notes on imagery

The hero tank image is the local `f17.jpg` supplied by the repo owner. For a strictly license-clean alternative, swap in a Wikimedia Commons public-domain photo of a British Mark I tank (Battle of Flers–Courcelette, 1916).

## Easter eggs

- Type `rendezook` anywhere on the page — watch the tank.
- Type `dossier` or `again` to replay the intro loader.
- DevTools console quotes a BF1 mission line on load.
- Other references are hidden in plain sight for fans of the game.
