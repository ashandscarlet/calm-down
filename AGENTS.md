# AGENTS.md — notes for an AI agent picking up this repo

## What this repo is

A portable, standalone copy of the Calm Down app (Space v5). One big
button — "I'm feeling overwhelmed" — opens a calming statement over a
slow dusk scene, with a breathing globe that guides the user in for
five seconds and out for five. Plain HTML/CSS/JS plus a tiny Node
server. No framework, no build step, no npm dependencies, no database,
no server data, no external requests, no images in the app itself.

## Clone and run

```bash
git clone https://github.com/ashandbender/calm-down.git
cd calm-down
node server.js
```

- Requires **Node 18+** (`node --version` to check). No `npm install` — there
  are no dependencies.
- The server listens on port **3000** by default. Override with
  `PORT=8080 node server.js`.
- Open **http://localhost:3000** in a browser. That is the whole install.
- The server exists only to serve files over HTTP. Do not remove it.

## File map

| File | What it does |
| --- | --- |
| `server.js` | Dependency-free Node server (built-in `http` + `fs`). Serves static files only. |
| `index.html` | App markup: dusk scene (glows, water bands, stars), home view, calm view, version stamp. |
| `app.js` | All client logic: 480×480 stage fit, statement deck, breathing clock, view switching, pause on hide. |
| `styles.css` | Dark-only theme, 480×480 stage, pure-CSS dusk scene, home + calm layouts. |
| `README.md` | Human-facing docs: how to run, how it works, Charm install notes. |
| `LICENSE` | MIT License. |
| `screenshots/` | App screenshots (desktop, Charm, Charm calm view) + `shoot.py`, the Playwright script that retakes them against a running server. |
| `assets/` | Images used by the README: Bender artwork, the Ash & Bender portrait. |

## Calm Down rules — do not change these

These behaviours are deliberate. Do not "improve" them without being asked.

1. **One button, and only one button, on home.** The home view has the
   breathing orb, "Take a moment.", the sub-line and the big
   "I'm feeling overwhelmed" button. There is no "Another one" button
   anywhere in v5 — that was a superseded v1 layout. Do not re-add it.
2. **The count lives below the globe, never inside it.** In v5 the
   breathe label ("breathe in" / "breathe out") and the count digit sit
   in their own row under the globe. Do not put a breathe label or a
   number inside the globe.
3. **One clock drives label, count and globe.** The 10-second breathing
   cycle runs on a single `requestAnimationFrame` clock: inhale 0–5 s
   (globe 0.68→1.00, count 1–5), exhale 5–10 s (globe 1.00→0.68, count
   5–1), with cosine easing so the globe slows at full and empty. Never
   run the label, the count and the globe on separate timers — they
   would drift apart.
4. **No statement repeats until all 36 have been shown.** Statements
   are dealt from a Fisher–Yates shuffled deck, refilled and reshuffled
   only when empty, with the ends swapped if the first card of the new
   deck would equal the last statement shown. Display order is random,
   never source-array order. Never show the same statement twice in a
   row, and never let one repeat across a reshuffle boundary.
5. **Tap anywhere for another — except "← Start".** Tapping anywhere on
   the calm view (statement, globe, background) shows the next
   statement with the 280 ms fade. The "← Start" button stops
   propagation: it returns home and stops the breathing clock, and must
   NOT also trigger a new statement.
6. **Fixed zones, no overlap.** Inside the 48 px safe box the calm view
   is top row 48 px + statement zone 148 px + 6 px gap + globe zone
   138 px + count row 44 px = 384 px. Statement, globe and count can
   never overlap. Statement size follows length: ≤36 chars 40 px,
   ≤54 chars 33 px, longer 28 px.
7. **Pause when hidden, restart breathing on return.** On
   `visibilitychange` to hidden, the body gets class `paused` (scene
   and orb animations pause) and the breathing clock stops. On return
   the animations resume and, if still on the calm view, breathing
   restarts from zero.
8. **Version stamp on screen, bumped with every change.** The "v5"
   stamp sits bottom-right inside the stage. Bump it with every change,
   including a no-layout-change cache-busting republish. Never ship a
   change without bumping it.
9. **Charm-first layout.** Dark-only, fixed 480×480 stage centred and
   scaled by JS `fit()` to `min(viewport width, viewport height)/480`,
   all content inside the 48 px safe box, tap targets at least 48 px.
   The dusk scene is pure CSS — no images, no external requests. Do not
   add text-entry forms, and do not add a fit panel / FIT button /
   title-tap handler unless asked.
10. **The 36 statements are verbatim.** They live in `app.js` exactly
    as written, including apostrophes and punctuation. Do not edit,
    shorten or "improve" them without being asked.

## How to verify it works

```bash
node server.js &
curl -s -o /dev/null -w "%{http_code}\n" http://localhost:3000/
kill %1
```

- The `curl` command must return `200`.
- Open http://localhost:3000 in a browser and confirm: the home view
  shows the orb, "Take a moment.", the sub-line and the big button;
  tapping the button shows a statement instantly (no fade on entry)
  with the globe starting at scale 0.68 on "breathe in 1"; the globe
  expands over 5 s to full while the count runs 1–5, then contracts
  over 5 s while the count runs 5–1 on "breathe out"; tapping anywhere
  on the calm view shows a different statement; tapping repeatedly
  never repeats a statement until all 36 have been shown; "← Start"
  returns home and stops the clock; and the "v5" stamp is visible
  bottom-right.
- Check the app on a 480×480 viewport (or on the Charm) — everything
  must fit on one screen with no scrolling and no clipped or
  overlapping text.
- Retake the screenshots with `python3 screenshots/shoot.py` while the
  server is running, and confirm the desktop and Charm shots match
  what is in `screenshots/`.
