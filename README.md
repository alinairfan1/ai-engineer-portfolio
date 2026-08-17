# Alina Irfan — AI Engineer Portfolio

Personal portfolio site, built with React, Vite, and Tailwind CSS.

**Live: [alinairfan.vercel.app](https://alinairfan.vercel.app)**

## Stack & architecture

- **React 19 + Vite** — component-based SPA, no router (single-page with in-page section scrolling via `#hero`, `#projects`, etc.)
- **Tailwind CSS 4** (via `@tailwindcss/vite`) for styling, with a handful of components using scoped `<style>` blocks for animation-heavy layouts (e.g. `Hero.jsx`)
- **Content as data** — all copy (profile, projects, experience, skills, education) lives in [`src/data/content.js`](src/data/content.js), consumed by presentational components in `src/components/`
- **oxlint** for linting

Notable components:
- `ProjectCard.jsx` / `ProjectModal.jsx` — project grid and detail view; falls back from video → screenshot gallery → styled placeholder depending on what a project provides
- `Reveal.jsx`, `ScrambleText.jsx`, `MagneticButton.jsx` — scroll/interaction-driven motion primitives used throughout

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Outputs a static `dist/` folder — deployable to Vercel, Netlify, GitHub Pages, or any static host.

## Lint

```bash
npm run lint
```

---

This is a public copy of the source for showcase purposes — project preview videos and résumé files have been stripped out (résumé links point to the live site instead).
