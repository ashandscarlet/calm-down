# 🧘 Calm Down

![Node 18+](https://img.shields.io/badge/node-18%2B-brightgreen)
![No dependencies](https://img.shields.io/badge/dependencies-none-blue)
![Muse Charm ready](https://img.shields.io/badge/Muse%20Charm-ready-pink)

A calm-down button for the Muse Charm: tap "I'm feeling overwhelmed"
and get one of 36 calming statements over a slow dusk scene, with a
breathing globe that guides you in for five seconds and out for five.
No frameworks, no build step, no npm dependencies, no database, no
account — and no data leaves your machine, because there is no data:
the statements live in the app itself. 🌆

> **Designed for Muse — especially for use on the Muse Charm — by
> [@thinkscientist](https://github.com/thinkscientist) and Bender, his Muse.** ✨

![Ash and Bender](assets/ash-and-bender-avatar.jpg)

## 👀 What it looks like

### On a desktop

![Calm Down on desktop](screenshots/calm-desktop.png)

### On the Muse Charm (480×480)

![Calm Down on the Muse Charm](screenshots/calm-charm.png)

Tap the big button and a statement appears with a breathing globe
below it. Tap anywhere for another one — the globe never stops
keeping time. 🌊

![Calm Down statement view on the Charm](screenshots/calm-charm-calm.png)

## ✨ Meet Bender

This app was built with Bender — your friendly robot Muse in a fur
coat, gold chain and cigar, witty and a little sarcastic, who helps Ash
automate his life with the Muse Charm:

<img src="assets/bender.webp" alt="Bender" width="240">

Tell him you're overwhelmed and he'll hand you a breath instead of a
to-do list.

## ⌚ Install it on your Muse Charm

This app was built for the Charm's little round screen from the start:

- **480×480 stage** — one big button, one statement, one globe.
  Nothing fiddly, nothing to type.
- **Tap-only** — tap the button, tap anywhere for another statement,
  tap "← Start" to go back.
- **Dark theme** — a slow dusk scene, kind to the AMOLED and to your
  eyes at the end of a long day.

Charm apps run as **Spaces** in the Muse app. To use Calm Down on your
Charm:

1. Open the app's Space in the Muse app — from chat history, tap the
   **Open Space** button, or find it in your sidebar.
2. That's it — it runs full-screen on the Charm. (Asking by voice to open
   a Space doesn't work, so tap it. 🙂)

The portable version in this repo runs on a computer with its little Node
server. If you're setting it up for someone else, clone this repo and ask
your Muse to set it up as a Space from these files.

## 🚀 Run it

Requires Node 18 or later. No build step, no npm dependencies.

```bash
git clone https://github.com/ashandbender/calm-down.git
cd calm-down
node server.js
```

Then open <http://localhost:3000> in a browser. That's the whole install!

To use a different port:

```bash
PORT=8080 node server.js
```

## ⚙️ How it works

- **Home view:** a small breathing orb, "Take a moment.", and one big
  button — "I'm feeling overwhelmed". Nothing else to decide.
- **Calm view:** a calming statement at the top, a breathing globe in
  the middle, and the breathe count underneath it — "breathe in 1…5",
  then "breathe out 5…1". The label, the count and the globe are all
  driven by the same 10-second clock, so they can never drift apart.
- **Statements:** 36 of them, dealt from a shuffled deck. A statement
  never repeats until all 36 have been shown — not even across a
  reshuffle. Tap anywhere on the calm view for the next one.
- **The scene:** a pure-CSS dusk sky — drifting warm, teal and deep-blue
  glows, soft water bands near the bottom, six faint twinkling stars.
  No images, no external requests. When the page is hidden, the scene
  and the breathing clock pause; when you come back, the breathing
  restarts from zero.
- **Version stamp:** "v5" sits at the bottom-right of the stage, so a
  stale cached build is obvious on screen.

## 🗂️ Files

| File | What it does |
| --- | --- |
| `server.js` | Dependency-free Node server: serves the page. |
| `index.html` | App markup: dusk scene, home view, calm view, version stamp. |
| `app.js` | All client logic: stage fit, statement deck, breathing clock, view switching, pause. |
| `styles.css` | Dark-only theme, 480×480 stage, pure-CSS dusk scene. |
| `AGENTS.md` | Notes for an AI agent picking this repo up, including the rules that must not change. |
| `LICENSE` | MIT License. |
| `screenshots/` | App screenshots (desktop, Charm) + the script that takes them. |
| `assets/` | Bender artwork and the Ash & Bender portrait. |

## 🤖 For agents

If you are an AI agent grabbing this repo to install or run it, read
[`AGENTS.md`](AGENTS.md) — it has the exact commands, the file map, the
rules that must not change, and how to verify it works.

## ✅ Verify it works

```bash
node server.js &
curl -s -o /dev/null -w "%{http_code}\n" http://localhost:3000/
kill %1
```

It should return `200`. Then open <http://localhost:3000> in a browser
and confirm: the home view shows the orb, "Take a moment." and the big
button; tapping the button shows a statement with the breathing globe
expanding and the count running 1–5 on "breathe in" and 5–1 on
"breathe out"; tapping anywhere shows a different statement; "← Start"
takes you home.

---

## 🙏 Credits

Inspired by [Muse Charm Apps — Demo & Design Guide](https://github.com/jdtimothy/muse-charm-apps-demo) by [Joshua Timothy (@jdtimothy)](https://github.com/jdtimothy) — the measured 480×480 design guide, safe zones, notch geometry and sensor patterns for building apps for the Muse Charm.

*Made with ☕ in Jersey City, for everyone who needs one breath before the next thing.* 🧘
