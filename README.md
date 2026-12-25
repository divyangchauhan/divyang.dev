# Divyang Chauhan

[divyang.dev](https://www.divyang.dev) is a personal portfolio and blog about security, AI and software engineering. Next.js 16 prerenders the home page, blog, articles, résumé and 404 page. React 19 handles the mobile menu, theme switch, project filters and case study dialogs.

<p>
  <img src="docs/desktop.png" width="75%" alt="Desktop home page in light mode" />
  <img src="docs/mobile.png" width="23%" alt="Mobile home page in dark mode" />
</p>

## Local setup

Use Node 22 and the pnpm version in `package.json`.

```sh
pnpm install
pnpm dev
```

The development server uses [localhost:3000](http://localhost:3000) by default. For a production build, run `pnpm build` and then `pnpm start`.

## Checks

```sh
pnpm lint
pnpm format:check
pnpm test:indexnow
pnpm exec playwright install chromium
pnpm test:e2e
```

Playwright starts a production build on port 4173. The tests cover mobile and desktop layouts, keyboard navigation, theme persistence, filters, case studies, blog navigation, résumé printing, metadata and public assets. The suite also runs the cookie example readers can download.

## Updating the site

- Edit the case studies and filter tags in `src/data/projects.jsx`. Put new project artwork in `src/components/ProjectVisual.jsx` and update the category labels in `src/components/Projects.jsx`.
- Give each post a page in `src/app/blog/<slug>/page.jsx` and use the shared `Article` component. List the newest post first in `src/data/posts.js` and add its URL to `public/sitemap.xml` and `scripts/submit-indexnow.test.mjs`. The home page shows the first two posts. The full list lives at `/blog`.
- The landing page uses Geist and IBM Plex Mono. The résumé also uses IBM Plex Sans. Fontsource bundles all three locally.
- Change the palette and shared layout in `src/index.css`. The project gallery and case studies use `src/components/Projects.css`. The knot and its labels use `src/components/Intersection.module.css`.
- Keep the résumé in `src/components/Resume.jsx` and the downloadable PDF in `public/assets/` in sync. The print rules in `src/resume.css` fit the sheet on one 230 mm by 297 mm page.
- Keep the résumé links as ordinary anchors. Browser Back then restores the previous section of the home page. `HashScroll` accounts for the sticky navigation bar.
- Next.js replaces the entire Open Graph or Twitter object when a route defines its own. Routes import the shared social card metadata from `src/app/site-metadata.js`.

## Artwork

Run these commands after editing the corresponding artwork. Commit the generated files in `public/` with the changes.

```sh
pnpm icons  # Favicon and app icons drawn from src/brand.js
pnpm knot   # The grayscale WebP mask for both themes
pnpm og     # The 1200 by 630 social card
```

The knot and social card scripts use Playwright Chromium. The home page colors the knot with a CSS gradient. When changing the social card, give the PNG a new URL in `src/app/site-metadata.js` and update its tests so social networks fetch the new image.

## Deployment

Pushes to `master` deploy to [divyang.dev](https://www.divyang.dev) through Vercel. Pull requests get preview URLs. Keep the Next.js framework preset in `vercel.json` because this Vercel project originally used Vite. Vercel sets `VERCEL=1` to enable analytics. Local builds need no environment variables.

The Notify IndexNow workflow submits the URLs in `public/sitemap.xml` after each successful production deployment. The public ownership key is in `public/indexnow-key.txt`. Running `pnpm indexnow` makes a live submission.
