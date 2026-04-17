# prakhar-luke-dev.github.io — `battlefield1` branch

Portfolio for **Prakhar Bhandari** — AI Systems Engineer.
Each career chapter is a self-contained section with its own title card, dedication, and numbered project breakdown. Atmosphere is inspired by Battlefield 1's "War Stories" campaign; the copy is written to read clearly to recruiters who've never played the game.

**Live when this branch is published**: https://prakhar-luke-dev.github.io

## Page structure

```
Cover + Chapter picker
Prologue        "First Marks"            — Dehradun · 2019–2023 · education
Chapter I       HestaBit                 — Noida · 2023–Aug 2025 · 4 projects
Chapter II      BusinessNext (ACTIVE)    — Noida · Aug 2025–Present · 4 projects
Skills & Tools  7 categories             — languages, AI/ML, infra, etc.
Contact         email, LinkedIn, GitHub, résumé PDF
```

## Adding a new chapter (e.g., when you change jobs)

Two edits to `index.html`, no CSS or JS changes needed.

**1. Duplicate the War Story template at the bottom of the missions section.**
There's a big commented-out `<!-- TEMPLATE … -->` block near the bottom of `index.html`. Copy the article inside, paste it between War Story II and The Codex, then:

- Change `war-story--iii` / `id="war-story-iii"` to match the new story number.
- Fill in `.title-card__era`, `__place`, `__chapter`, `__title`, `__subtitle`, `__quote`, `__dedication`.
- For each mission inside: update `.mission__num`, `.mission__title`, `.mission__setup`, the `<ul>` of objectives, and `.mission__stack`.
- Update the `.war-story__stamp` to `ACTIVE DEPLOYMENT` (with `--active` class for the ember-glow pulse) or `COMPLETED TOUR`.

**2. Add a matching picker tile** inside `.picker__grid` near the top:
```html
<a class="tile tile--story-iii" href="#war-story-iii">
    <span class="tile__era">YYYY — YYYY</span>
    <span class="tile__place">City — Theater Name</span>
    <span class="tile__title">Chapter III</span>
    <span class="tile__sub">Your Story Name</span>
    <span class="tile__status">COMPLETED</span>
</a>
```
Add `tile--active` to the class list if the chapter is in progress — it gets the ember pulse.

That's it. Save and refresh; the new story slots in with the same cinematic treatment as the others.

## Branches

- `main` — Cowboy Bebop theme (currently published)
- `battlefield1` — this theme; switch Pages source → Save to make it live

## Local preview

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Files

```
index.html               — anthology + stories + codex + communiqué
styles.css               — palette, typography, title cards, missions, picker tiles
script.js                — ember canvas, intro loader, title-card reveal, parallax, easter eggs
assets/
├── images/hero-tank.jpg — Mark I tank in smoke (local copy of the user's f17.jpg)
├── favicon.svg          — stencil P on a dog tag
└── audio/ambience.mp3   — (optional) royalty-free WWI ambient loop for the RADIO toggle
resume/Prakhar_resume_feb26.pdf — linked from Communiqué
```

## Imagery

The hero tank image is a local file from the repo owner's collection. For a strictly license-clean alternative, swap in a Wikimedia Commons public-domain photograph of a British Mark I tank (Flers–Courcelette, 1916, or Cambrai, 1917).

## Easter eggs

- Type `rendezook` anywhere on the page — watch the tank.
- Type `dossier` or `again` to replay the intro loader.
- DevTools console quotes a BF1 mission line on load.
- Hidden HTML comment above the Communiqué section for fans.
- Footer signs off with a unit reference from the `Through Mud and Blood` War Story.
