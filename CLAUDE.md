# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — start Vite dev server with HMR
- `npm run build` — production build (outputs to `dist/`)
- `npm run preview` — serve the production build locally
- `npm run lint` — run oxlint (config in `.oxlintrc.json`, plugins: `react`, `oxc`)

There is no test runner configured in this project.

## Architecture

This is a single-page portfolio site for a fictional Greek interior design studio ("interior studio"), built with Vite + React 19 + `react-router-dom` 7. All UI copy is in Greek (`lang="el"`).

### Routing

`src/App.jsx` defines the routes: `/` → `StudioPage` (homepage), `/projects` → `ProjectsPage` (filterable portfolio), `/project/:slug` → `ProjectPage` (detail page built from a `PROJECTS` entry), `/studio` → redirect to `/` (keeps the hash), `*` and unknown slugs → `NotFound`. `DemoBadge` is rendered once in `App.jsx`, outside the routes.

### Data-driven content

Per-client content is split across three data files (see README «Νέο demo για πελάτη»):
- `src/data/brand.js` — studio name, tagline, city, contact details, social links, stats (marquee/Expertise numbers), brand colors and the `demo` switch. It is also imported by `vite.config.js` (a small `transformIndexHtml` plugin fills `%BRAND_*%`/`%ROBOTS%` in `index.html`), so it must stay plain data: no imports, no browser APIs. `main.jsx` writes `BRAND.colors` onto the CSS custom properties on `<html>`.
- `src/data/projects.js` — `STOCK_PHOTO_IDS` + `stock(i, w)` / `unsplash(id, w)` helpers, `PROJECTS` (each with an explicit `slug`, card/hero images and a nested `details` object with exactly 5 `gallery` images), `FILTERS`, portfolio marquee items. Photo usage is documented in `CREDITS.md`.
- `src/data/studio.js` — homepage content (featured projects link to `PROJECTS` by slug, services, process, testimonials, contact form fields).

Images load from Unsplash; there are no local project images in the repo.

`ProjectsGrid` filters `PROJECTS` by category client-side and staggers card entrance/exit using a `gone` state set plus per-card CSS transition delays (no animation library).

### Styling convention

Styling is a deliberate mix, not one system:
- Most component styling is inline `style={{...}}` objects in JSX. Solid brand colors are written as `var(--bg)`, `var(--ink-soft)`, etc. (not hex), so `brand.js` can re-theme them; translucent `rgba(...)` tints are still literal.
- `src/styles/global.css` holds shared color tokens (CSS custom properties on `:root`), keyframes (`mq` marquee scroll, `arrowLoop`), and state-driven rules that key off `data-*` attributes rather than class names (e.g. `[data-reveal].in`, `[data-pcard].out/.gone`, `[data-filter].on`, `[data-phost]:hover [data-zoom]`).
- Responsive overrides live in one `@media (max-width: 860px)` block in `global.css` targeting `[data-resp="..."]` attributes set on elements throughout the components (e.g. `data-resp="hdr"`, `data-resp="pgrid"`, `data-resp="qbtns"`), instead of per-component responsive logic.

When adding new interactive/animated elements, follow this pattern: mark the element with a `data-*` attribute and add the corresponding rule to `global.css`, rather than introducing a new styling approach (CSS modules, styled-components, Tailwind, etc.) — none of those are set up.

### Custom interaction hooks (`src/hooks/`)

Effects are hand-rolled with plain DOM APIs and `requestAnimationFrame`, not animation libraries:
- `useCustomCursor` — custom ring+dot cursor that follows the pointer with lerp easing; disabled on coarse pointers (touch).
- `useSmoothScroll` — wheel-driven lerp smooth scrolling with its own hash-link click interception; no-ops under `prefers-reduced-motion` or touch.
- `useReveal` — `IntersectionObserver`-based scroll reveal that adds an `.in` class to any `[data-reveal]` element; includes a failsafe timeout so content isn't stuck hidden.
- `useParallax` — scroll-linked `translateY`/`scale` on a ref based on its enclosing `<section>`'s viewport position.
- `useIntroCurtain` — one-shot timed fade-out of the initial loading curtain overlay.

These hooks are applied at the page level (`ProjectsPage`) via refs passed down to components (`Cursor`, hero image ref, etc.), not wrapped around individual components.
