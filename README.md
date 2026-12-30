# NOCTURNE — Fire Kitchen, Copenhagen

[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)

A premium, editorial restaurant website for a **fictional** restaurant. Built as a
portfolio-grade front-end demo with React, TypeScript, Vite and Tailwind CSS.

> **Demo notice:** NOCTURNE is an invented restaurant. The address, phone number,
> email, menu and reservation flow are illustrative only. The reservation form
> does not send data anywhere — it validates locally and shows a demo
> confirmation.

## Flat repo layout — ready for GitHub Pages

Every file sits at the repo root, with **no sub-folders**:

- `index.html` — the built, self-contained site (all CSS and JS inlined). This is
  what GitHub Pages serves.
- The source files (`App.tsx`, `main.tsx`, `index.css`, the components,
  `content.ts`, `cn.ts`) are at the root too, next to the config files.

So the repo can be published as-is: **Settings → Pages → Deploy from a branch →
`main` → `/ (root)`**. Nothing needs to be moved.

## Publish to GitHub Pages

```bash
git init -b main
git add .
git commit -m "NOCTURNE restaurant website"
git remote add origin https://github.com/<user>/<repo>.git
git push -u origin main
```

Then on GitHub: **Settings → Pages → Source: Deploy from a branch → Branch:
`main`, folder `/ (root)` → Save**. The site goes live at
`https://<user>.github.io/<repo>/` within a minute or two.

`index.html` is committed, so the page works even before you install anything.

## Quick start (development)

```bash
npm install
npm run dev
```

The dev server opens `http://localhost:5173/index.src.html` — `index.src.html`
is the Vite entry template, while `index.html` is the built output.

Requires Node 20.19+ (or 22 LTS — see `.nvmrc`).

## Scripts

| Command             | What it does                                                        |
| ------------------- | ------------------------------------------------------------------- |
| `npm run dev`       | Start the Vite dev server on `index.src.html`                        |
| `npm run build`     | Build, then copy the single-file output to `index.html` at the root  |
| `npm run preview`   | Serve the built output from `dist/`                                  |
| `npm run typecheck` | Run `tsc --noEmit`                                                   |

`npm run build` runs `vite build` (output in `dist/index.src.html`) and then
`node postbuild.mjs`, which copies it over the root `index.html`. `dist/` is
git-ignored; `index.html` is not.

The build uses `vite-plugin-singlefile`, so the output is one self-contained
HTML file, and `base` is `./` in `vite.config.ts`, so it works from any path —
including a GitHub Pages project site at `https://<user>.github.io/<repo>/`.

## Tech stack

- React 19 + TypeScript
- Vite 7
- Tailwind CSS 4 (via `@tailwindcss/vite`)
- Lucide React icons
- Google Fonts: Fraunces (display serif), Inter (sans), IBM Plex Mono (labels)

No backend, no environment variables, no API keys required.

## Project structure

```
.
├── index.html              # Built site (committed) — GitHub Pages serves this
├── index.src.html          # Vite entry template
├── main.tsx                # React entry point
├── App.tsx                 # Page composition
├── index.css               # Design tokens, fonts, base styles, utilities
├── content.ts              # Menu, signature dishes, gallery, hours, time slots
├── cn.ts                   # Class-name helper (clsx + tailwind-merge)
├── Navbar.tsx              # Fixed nav + mobile full-screen menu
├── Hero.tsx                # Editorial split hero
├── Story.tsx               # Our Story — editorial layout with drop cap
├── MenuSection.tsx         # Filterable menu with dotted price leaders
├── SignatureDishes.tsx     # Alternating editorial dish features
├── Gallery.tsx             # Asymmetric grid + lightbox (keyboard support)
├── Experience.tsx          # Sticky image + accordion principles
├── Reservation.tsx         # Validated demo reservation form
├── Location.tsx            # Stylised demo map + hours/contact
├── Footer.tsx              # Branding, nav, hours, contact, socials
├── Reveal.tsx              # IntersectionObserver scroll reveal
├── postbuild.mjs           # Copies dist/index.src.html → index.html
├── vite.config.ts
├── tsconfig.json
├── package.json
├── package-lock.json
├── .gitignore
├── .gitattributes
├── .editorconfig
├── .nvmrc
├── LICENSE
└── README.md
```

## Features

- Responsive navigation with scroll-aware styling and animated mobile menu
- Editorial hero with overlapping photography and info bar
- Filterable menu (Starters / Mains / Desserts / Beverages / Full Menu)
- Signature dish features with alternating layouts
- Gallery lightbox with previous/next, thumbnails, keyboard navigation
- Experience accordion
- Reservation form with full client-side validation and demo confirmation state
- Stylised SVG demo map (no external map dependency)
- Scroll-reveal animations respecting `prefers-reduced-motion`
- SEO meta, Open Graph tags and Restaurant JSON-LD (clearly fictional)

## Photography

All imagery is hot-linked from [Pexels](https://www.pexels.com) (free to use,
no attribution required). Credits are noted in the gallery footer. If you
self-host, download the images and replace the URLs in `content.ts` and the
section components.

## Deployment

### GitHub Pages (no build step needed)

`index.html` at the root is already the built site — enable Pages from the
`main` branch, `/ (root)` folder, and it is live. Re-run `npm run build` after
editing sources to refresh `index.html`.

### Vercel

Import the repo in Vercel. Framework preset: **Vite**. Build command:
`npm run build`. Output: `dist`. No environment variables needed.

### Netlify

New site → import → build command `npm run build`, publish directory `dist`.
No environment variables needed.

## Customisation

- **Brand & copy:** edit text directly in the section components.
- **Menu & dishes:** edit `content.ts`.
- **Colours & fonts:** edit the `@theme` tokens in `index.css`.
- **Hours & contact:** `content.ts` + `Location.tsx` / `Footer.tsx`.

## Licence

MIT — see [LICENSE](LICENSE). Restaurant identity, copy and menu are original
fictional content created for demonstration purposes.
