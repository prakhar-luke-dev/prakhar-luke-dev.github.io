# prakhar-luke-dev.github.io — `battlefield1` branch

Portfolio for **Prakhar Bhandari** — AI Systems Engineer.
Each career chapter is a self-contained section with its own title card, dedication, and numbered project breakdown. Atmosphere is inspired by Battlefield 1's "War Stories" campaign; the copy is written to read clearly to recruiters who've never played the game.

**Live when this branch is published**: https://prakhar-luke-dev.github.io

## Page structure (reverse-chronological — latest first)

```
Cover + section picker
Skills & Tools  7 categories             — languages, AI/ML, infra, etc.
Chapter I       BusinessNext (ACTIVE)    — Noida · Aug 2025–Present · 5 projects
Chapter II      HestaBit                 — Noida · 2023–Aug 2025 · 4 projects
Prologue        "First Marks"            — Dehradun · 2019–2023 · education
Currently       off-duty interests       — system-level optimisation (code / health)
Contact         email, LinkedIn, GitHub, résumé PDF
```

Chapter numbers reflect **reading order** (Chapter I is the current role); era
labels carry the chronology. When a new job starts, renumber the current one to
II (and so on) so Chapter I always means "the present."

## Adding a new chapter (e.g., when you change jobs)

Three edits to `index.html`. No CSS or JS changes needed.

**1. Renumber the existing chapters.** Current role = `CHAPTER I`; previous role = `CHAPTER II`; the one before that = `CHAPTER III`; etc. Each chapter's `.title-card__chapter` label shifts down by one. Only the display label changes — `id="war-story-i"` / `id="war-story-ii"` stay bound to the original roles so hash links keep working.

**2. Duplicate the chapter template.** There's a `<!-- TEMPLATE FOR FUTURE CHAPTERS -->` comment block in `index.html`. Copy the article inside, paste it **immediately above the current Chapter I** (so the new role displays first), then:

- Give it a new id like `id="war-story-iii"`.
- Fill in `.title-card__era`, `__place`, `__chapter` (`CHAPTER I`), `__title` (company name), `__subtitle`, `__role`, `__quote`, `__dedication`.
- Fill the `.chapter-intro__lead` paragraph with the role summary.
- For each mission: update `.mission__num`, `.mission__title`, objective bullets, `.mission__stack`.
- Set the `.war-story__stamp` to `ACTIVE DEPLOYMENT` (with `--active` class) for the new role; change the previous chapter's stamp to `COMPLETED TOUR`.

**3. Add a matching picker tile** at the top of `.picker__grid`, right after the Skills tile:
```html
<a class="tile tile--story-current tile--active" href="#war-story-iii">
    <span class="tile__era">YYYY — Present</span>
    <span class="tile__place">City, Country</span>
    <span class="tile__title">Chapter I</span>
    <span class="tile__sub">Company Name</span>
    <span class="tile__status">ACTIVE</span>
</a>
```
Remove `tile--active` from whatever was the old current role's tile and change its status from `ACTIVE` to `COMPLETED`.

That's it. Save and refresh; the new chapter slots in with the same cinematic treatment.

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
