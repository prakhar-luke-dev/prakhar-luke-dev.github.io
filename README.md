# prakhar-luke-dev.github.io

Personal portfolio for **Prakhar Bhandari** — AI Systems Engineer.
Cowboy Bebop themed, single-page, zero-build. GitHub Pages serves the static files directly.

**Live**: https://prakhar-luke-dev.github.io

## Structure

```
index.html     — single-page scroll, six "sessions"
styles.css     — palette, typography, title cards, bounty cards
script.js      — starfield, intro countdown, scroll reveals, jazz toggle
assets/        — favicon, optional jam.mp3 (royalty-free jazz loop)
resume/        — résumé PDF, linked from the Contact section
```

## Local preview

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy

Push to `main`. GitHub Pages serves the repo root automatically because the repo name matches `<username>.github.io`.

## Easter eggs

- Type `jazz`, `bebop`, or `bang` anywhere on the page to replay the intro.
- Open DevTools console for a parting message.
- Other nods are hidden in plain sight for the fans.
