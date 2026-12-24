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
    400,
    '@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2',
  ),
  face(
    'IBM Plex Mono',
    600,
    '@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-600-normal.woff2',
  ),
].join('\n')

const { url, width, height } = openGraphImages[0]
const diamond = (y, rx = 99, ry = 39) =>
  `M141 ${y - ry} ${141 + rx} ${y} 141 ${y + ry} ${141 - rx} ${y}Z`
const layers = ['CLIENT', 'API', 'SERVICES', 'DATA', 'INFRA']
  .map((label, index) => {
    const y = 62 + index * 54
    const opacity = 1 - index * 0.125
    const detail =
      index === 4
        ? [-0.45, 0, 0.45]
            .map(
              (shift) =>
                `<path d="M${141 - 99 / 2 + (shift * 99) / 2} ${y - 39 / 2 - (shift * 39) / 2}l99 39" fill="none" stroke="currentColor" opacity=".18" />`,
            )
            .join('')
        : `<path d="${diamond(y, 99 * 0.54, 39 * 0.54)}" fill="none" stroke="currentColor" opacity=".38" />`
    const nodes =
      index === 0
        ? `<path d="${diamond(y, 22, 10.5)}" fill="currentColor" /><circle cx="141" cy="${y - 39}" r="2.8" fill="currentColor" />`
        : `<g fill="currentColor" opacity="${opacity}"><circle cx="42" cy="${y}" r="2.1" /><circle cx="240" cy="${y}" r="2.1" /></g>`
    return `<g>
      <path d="${diamond(y)}" fill="#222820" stroke="currentColor" stroke-width="1.3" stroke-opacity="${opacity}" />
      ${detail}${nodes}
      <path d="M249 ${y}h17" fill="none" stroke="currentColor" opacity=".3" />
      <text x="275" y="${y + 3.5}" class="diagram-label">${label}</text>
    </g>`
  })
  .reverse()
  .join('')
const html = `<!doctype html><meta charset="utf-8"><style>
${fonts}
*{margin:0;box-sizing:border-box}
body{width:${width}px;height:${height}px;background:${color.bg};color:${color.ink};font-family:'IBM Plex Sans',sans-serif;padding:44px 52px;position:relative}
header{display:flex;align-items:center;gap:12px;font:600 18px 'IBM Plex Mono';letter-spacing:-.04em}
.mark{display:flex;align-items:center;justify-content:center;width:38px;height:38px;border-radius:5px;background:#d6f57b;font-size:25px;letter-spacing:-.09em;padding-right:2px}
h1{font-size:100px;line-height:.96;font-weight:600;letter-spacing:-.065em;margin:65px 0 24px -5px}
h2{display:flex;align-items:center;gap:11px;font-size:22px;line-height:1.2;font-weight:400;letter-spacing:-.015em}
h2::before{content:'';width:8px;height:8px;border-radius:50%;background:#435b25}
p{margin-top:23px;max-width:540px;font-size:23px;line-height:1.5;color:${color.body};text-wrap:pretty}
footer{position:absolute;bottom:43px;left:52px;right:483px;display:flex;justify-content:space-between;font:600 10px 'IBM Plex Mono';letter-spacing:.1em;color:${color.body}}
.art{position:absolute;right:20px;top:20px;bottom:20px;width:416px;background:#222820;color:#d6f57b;border-radius:6px;overflow:hidden}
.art-label{position:absolute;top:29px;left:29px;right:29px;display:flex;justify-content:space-between;font:600 10px 'IBM Plex Mono';letter-spacing:.1em}
.art svg{position:absolute;top:57px;left:8px;width:400px;height:440px}
.diagram-label{fill:#c0cab6;font:400 10.5px 'IBM Plex Mono';letter-spacing:.5px}
.art-footer{position:absolute;bottom:28px;left:29px;right:29px;border-top:1px solid #596249;padding-top:20px;display:flex;justify-content:space-between;font:600 10px 'IBM Plex Mono';letter-spacing:.05em}
</style>
<header><span class="mark">d.</span>divyang.dev</header>
<h1>Divyang<br>Chauhan.</h1>
<h2>Principal Software Engineer</h2>
<p>I build software, from backend systems and cloud infrastructure to everyday desktop tools.</p>
<footer><span>BUILT WITH INTENT.</span><span>INDIA / REMOTE</span></footer>
<aside class="art">
  <div class="art-label"><span>THINK IN SYSTEMS.</span><span>05 / LAYERS</span></div>
  <svg viewBox="0 0 400 340" aria-hidden="true">
    <path d="M141 23V317M42 62V278M240 62V278" fill="none" stroke="currentColor" opacity=".22" stroke-dasharray="2 5" />
    ${layers}
  </svg>
  <div class="art-footer"><span>BUILD FOR PEOPLE.</span><span>FROM THE GROUND UP</span></div>
</aside>`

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
