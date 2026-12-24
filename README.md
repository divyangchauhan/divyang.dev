# Divyang Chauhan — Portfolio

Personal portfolio site for [divyang.dev](https://www.divyang.dev).

## Tech stack

- **Next.js 16** (App Router) + **React 19**
- **Vercel** (hosting + deploys)
- **pnpm** — the repo is pinned to a version via `packageManager`, so use it rather than npm or yarn

Every route is prerendered to static HTML at build time; nothing here needs a
server runtime. Routes are server components by default — `'use client'` marks
the few small islands that need browser state.

## Local setup

```bash
pnpm install
pnpm dev                # http://localhost:3000
pnpm build              # prerenders every route into .next/
pnpm start              # serve the production build
```

The five-layer hero is the default. To use the preview on port 3001:

```bash
pnpm dev:layers         # five platform layers, http://localhost:3001
```

This command uses `.next-layers/` for its build cache, separate from the
default development and production builds.

## Checks

```bash
pnpm lint               # eslint
pnpm format:check       # prettier (pnpm format to write)
pnpm test:e2e           # playwright
```

CI runs all three on every pull request, on Node 22.

`test:e2e` builds and starts the production server itself, so there is nothing
to run first — but it does need the browser once:

```bash
pnpm exec playwright install chromium
```

The suite is one spec covering layout at six widths, keyboard navigation, reduced-motion preferences, and the case-study popup and filter
interactions, per-route metadata, and the icon/manifest/crawler assets.

## Generated assets

Two scripts write into `public/`. Both are run by hand and their output is
committed — neither runs at build time.

```bash
pnpm icons              # favicon + PWA icon set
pnpm og                 # the 1200x630 social card
```

When the social card changes, give the generated file a new name and update
`src/app/site-metadata.js`, the generator, and its tests together. Social
networks cache previews by URL, so overwriting an existing image path can leave
old artwork visible after deployment.

Both render in Playwright — `pnpm og` draws the card from the same design
tokens the site uses — so they need the browser installed as above. The résumé
PDF at
`public/assets/` is maintained by hand and must be kept in step with the
`/resume` route.

## Deployment

Pushes to `master` deploy to production at
[divyang.dev](https://www.divyang.dev); pull requests get a preview URL.

`vercel.json` sets the framework preset. It is not optional — the Vercel
project predates the Next.js migration, and a preset set on the project wins
over auto-detection, so without it the build looks for a Vite `dist/`.

No environment variables are required locally. Web Analytics is enabled only
when Vercel sets `VERCEL=1` at build time; local production builds do not
request Vercel-only endpoints.

After Vercel reports a successful Production deployment, the
`Notify IndexNow` GitHub workflow submits every URL in `public/sitemap.xml` to
the global IndexNow endpoint. `public/indexnow-key.txt` is the required public
ownership proof. The workflow can also be run manually from GitHub Actions;
`pnpm indexnow` performs the same live submission locally.

## Project structure

```
src/
  app/                  # routes, layout, and per-route metadata
  components/           # the sections each route composes
  data/                 # project copy and case studies
  theme.js              # shared palette for the résumé and social artwork
  index.css             # portfolio tokens, layouts, and responsive styles
  resume.css            # résumé sheet geometry and print rules
  secondary.css         # résumé toolbar and 404 page
public/                 # static assets, served from the site root
scripts/                # asset generators (see above)
tests/                  # playwright spec
```

## Conventions worth knowing

**Preserve the existing design system.** The editorial design uses warm cream,
charcoal, and lime with bundled IBM Plex fonts. Portfolio styles and CSS tokens
live in `src/index.css`; keep shared palette values in sync with `src/theme.js`
for the social-card generator. The résumé sheet and its print rules live in
`src/resume.css`, and supporting page styles live in `src/secondary.css`.
Project illustrations are lightweight decorative SVG/CSS in `ProjectVisual.jsx`.
The hero uses `LayeredSystemArtwork.jsx` to draw the five platform layers.
Its CSS animation respects `prefers-reduced-motion`. Case studies use a native
modal dialog with a scrollable reading area, Escape/backdrop dismissal, focus
containment, and focus restoration to the project button.

**Résumé links use document navigation.** Keep homepage résumé links as native
anchors so browser Back restores the native section-hash history correctly.
`HashScroll` handles sticky-header clearance for those section anchors.

**Next merges metadata shallowly.** A page exporting its own `openGraph` or
`twitter` object replaces the layout's rather than merging into it, silently
dropping the social card. Anything a route has to restate lives in
`src/app/site-metadata.js` to be spread back in, and a test asserts every route
still carries a full card.

**The canonical URLs have no trailing slash.** Next normalises the root that
way and ignores an absolute URL that disagrees, so `public/sitemap.xml` and the
JSON-LD follow it rather than fight it.

**Fonts are self-hosted** from `@fontsource`, one `@font-face` per weight via
the `latin-` entry points. A test fails the build if anything requests a font
CDN. This is why the site does not use `next/font`: `scripts/generate-og.mjs`
reads those `.woff2` files out of `node_modules` to draw the social card.
