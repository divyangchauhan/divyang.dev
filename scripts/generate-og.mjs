// Run pnpm og after changing the hero or the social image URL.
import { readFileSync } from 'node:fs'
import { openGraphImages } from '../src/app/site-metadata.js'
import { createRequire } from 'node:module'
import { chromium } from '@playwright/test'
import { color } from '../src/theme.js'

const require = createRequire(import.meta.url)

const face = (family, weight, file) => `@font-face{
  font-family:'${family}';font-style:normal;font-weight:${weight};
  src:url('data:font/woff2;base64,${readFileSync(require.resolve(file), 'base64')}') format('woff2');
}`

const fonts = [
  face(
    'IBM Plex Sans',
    400,
    '@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-400-normal.woff2',
  ),
  face(
    'IBM Plex Sans',
    600,
    '@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-600-normal.woff2',
  ),
  face(
    'IBM Plex Sans',
    700,
    '@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-700-normal.woff2',
  ),
  face(
    'IBM Plex Mono',
    600,
    '@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-600-normal.woff2',
  ),
].join('\n')

const { url, width, height } = openGraphImages[0]
const landscape = readFileSync('public/assets/range.png', 'base64')
const html = `<!doctype html><meta charset="utf-8"><style>
${fonts}
*{margin:0;box-sizing:border-box}
body{background:#f8faff;color:${color.ink};font-family:'IBM Plex Sans',sans-serif;padding:64px 70px}
img{position:absolute;inset:0;width:100%;height:100%;z-index:-1;image-rendering:pixelated;
  mask-image:linear-gradient(90deg,transparent 20%,#0001 40%,#0003 52%,black 69%)}
header{display:flex;align-items:center;gap:14px;font:600 28px 'IBM Plex Mono';letter-spacing:-.05em}
h1{font-size:83px;line-height:1.08;letter-spacing:-.063em;margin:112px 0 16px -4px}
h2{font-size:37px;line-height:1.2;font-weight:600;letter-spacing:-.028em;color:${color.accent}}
p{margin-top:32px;max-width:545px;font-size:29px;line-height:1.42;color:${color.bodyAlt};text-wrap:balance}
</style>
<img src="data:image/png;base64,${landscape}" alt="">
<header><svg
            width="48"
            height="40"
            viewBox="0 0 19 16"
            aria-hidden="true"
            shapeRendering="crispEdges"
          >
            <path
              fill="#749fff"
              d="M7 14V11H9V8H11V5H13V3H15V6H16V8H17V11H19V14Z"
            />
            <path
              fill="#2f3ad1"
              d="M0 14V11H2V8H4V5H6V2H8V0H10V3H11V6H13V9H14V12H16V14Z"
            />
            <path fill="white" d="M5 8V6H7V4H8V2H9V5H10V7H11V9H9V8H8V7H7V8Z" />
            <path fill="#19268a" d="M8 14V11H9V8H11V9H13V11H14V12H16V14Z" />
          </svg>divyang.dev</header>
<h1>Divyang Chauhan</h1>
<h2>Principal Software Engineer</h2>
<p>I build software, from backend systems and cloud infrastructure to everyday desktop tools.</p>`

const browser = await chromium.launch()
try {
  const page = await browser.newPage({ viewport: { width, height } })
  await page.setContent(html)
  await page.evaluate(() => document.fonts.ready)
  await page.screenshot({ path: 'public' + url })
  console.log('wrote public' + url)
} finally {
  await browser.close()
}
