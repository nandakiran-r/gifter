# Gifter 🎁

A Christmas-themed gift experience built with **Vite + React + Framer Motion**.

Enter your name, unwrap a 3D present, and receive a personalised Christmas note —
sealed with wax, wrapped with snow, and delivered with a little confetti.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build → dist/
npm run preview    # preview the production build
```

## How it works

1. **Landing** — a CSS-3D present (green box, crimson lid, gold ribbon + bow) tilts
   toward your cursor. Type your name — it appears live on the gift tag.
2. **Unwrapping** — the box shakes, the lid launches, light bursts, and chimes play.
3. **The note** — a wax-sealed card opens with a randomly chosen, personalised
   Christmas message. Copy it or wrap another gift.

## Features

- **3D gift box** built from CSS 3D transforms (`src/components/GiftBox.jsx`,
  `src/gift.css`), with pointer-tilt spring physics via Framer Motion.
- **Canvas snowfall** with depth, glow and reduced-motion support
  (`src/components/SnowCanvas.jsx`).
- **Canvas confetti burst** on reveal (`src/components/Confetti.jsx`).
- **Web Audio chimes** — no audio files (`src/utils/sound.js`), with a sound toggle.
- **Aurora background** with drifting colour blobs, twinkling stars and vignette.
- **Wax-sealed note card** with copy-to-clipboard and "wrap another gift".
- **Persistence** — remembers your name in `localStorage`.
- **Responsive** — tuned for desktop, tablet and small phones (form stays above
  the fold down to 360×740).
- **Accessible** — semantic landmarks, labelled input, keyboard-operable gift,
  live-region announcements, visible focus rings, and `prefers-reduced-motion`
  handling (CSS + Framer Motion `MotionConfig`).

## Structure

```
index.html
src/
  main.jsx              entry
  App.jsx               stage orchestration (landing → unwrapping → note)
  index.css             design tokens, background, header, buttons, note card
  landing.css           hero layout, form, stage layouts, responsive
  gift.css              3D gift box + unwrap choreography
  components/
    GiftBox.jsx         3D present + bow + ribbons + tag
    NameForm.jsx        name input + submit
    NoteCard.jsx        wax-sealed note + copy/restart actions
    SnowCanvas.jsx      snow particle canvas
    Confetti.jsx        celebration burst canvas
  data/messages.js      note templates
  utils/sound.js        Web Audio chime helpers
```

## Fonts

Fraunces (display), Inter (body) and Caveat (handwriting) via Google Fonts.
