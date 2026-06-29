# Armand Angelo Barrios — Portfolio

Personal portfolio built with **Vite + React**. Brutalist black-and-white design system with gamified UI elements.

Live: [armandbarrios-portfolio.vercel.app](https://armandbarrios-portfolio.vercel.app)

## Stack

- **React 18** + **Vite 6**
- Pure CSS (no Tailwind, no UI library) — custom design tokens, brutalist system
- Deployed on **Vercel** via CLI

## Dev

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build → dist/
npm run preview  # preview the build locally
npm run deploy   # build + deploy to Vercel + pin alias
```

## Project structure

```
portfolio/
├── index.html                    # entry point, OG meta, favicon
├── public/
│   ├── pepe.png                  # hero card image + favicon
│   ├── movie.jpg                 # card images
│   ├── freshgrad.jpg
│   ├── anime.jpg
│   └── league.png
├── src/
│   ├── main.jsx
│   ├── App.jsx                   # section composition + layout
│   ├── index.css                 # design tokens + global reset
│   ├── data/
│   │   └── certs.js              # cert data — single source of truth
│   └── components/
│       ├── Nav.jsx / .css        # sticky top nav
│       ├── Hero.jsx / .css       # name, card carousel, bio, spawn location
│       ├── SpawnLocation.jsx / .css  # live PHT clock + location card
│       ├── StatStrip.jsx / .css  # scrolling stats ticker
│       ├── Experience.jsx / .css # field log / work history
│       ├── CertVault.jsx / .css  # cert collection grid
│       ├── CertCard.jsx / .css   # cert card with zoom-in
│       ├── CertModal.jsx / .css  # cert detail overlay (portal)
│       ├── Contact.jsx / .css    # contact section
│       ├── SectionNav.jsx / .css # fixed section nav (desktop: right rail, mobile: bottom dots)
│       ├── BackToTop.jsx / .css  # back to top button
│       ├── Background.jsx / .css # grain texture overlay
│       ├── StageDivider.jsx / .css
│       ├── Footer.jsx / .css
│       ├── Reveal.jsx / .css     # scroll-reveal wrapper
│       └── CursorTrail.jsx / .css
```

## Adding a cert

Open `src/data/certs.js` and flip `earned: false` → `true` with the date. The grid counter updates automatically. To add a new cert, append an object to the array.

## Design tokens

Defined in `src/index.css`:

| Token | Value |
|---|---|
| `--ink` | `#0a0a0a` |
| `--paper` | `#f5f0e8` |
| `--ash` | `#c8c4bc` |
| `--fog` | `#e8e4dc` |
| `--line` | `3px` |
| `--shadow` | `7px 7px 0 #0a0a0a` |
