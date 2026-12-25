// Render the social card offline. Run pnpm knot first if the geometry changes.
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { chromium } from '@playwright/test'
import sharp from 'sharp'
import { openGraphImages } from '../src/app/site-metadata.js'
import { mark } from '../src/brand.js'

const require = createRequire(import.meta.url)
const asset = (file) => readFileSync(require.resolve(file), 'base64')
const sans = asset(
  '@fontsource-variable/geist/files/geist-latin-wght-normal.woff2',
)
const mono = asset(
  '@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-600-normal.woff2',
)
const knot = asset('../public/assets/trefoil.webp')
const { url, width, height } = openGraphImages[0]

const html = `<!doctype html>
<meta charset="utf-8">
<style>
  @font-face {font-family:Geist; font-weight:100 900;src:url('data:font/woff2;base64,${sans}')}
  @font-face {font-family:Mono; font-weight:600;src:url('data:font/woff2;base64,${mono}')}
  body {margin:0;padding:56px 70px;color:#0d1019;font-family:Geist}
  header {display:flex;align-items:center;gap:11px;font-size:26px;font-weight:680;letter-spacing:-.055em}
  span {color:#244dff}
  h1 {margin:26px 0 0 -5px;font-size:111px;font-weight:630;line-height:.97;letter-spacing:-.052em}
  p {margin:78px 0 0;font:600 16px Mono;text-transform:uppercase;letter-spacing:.08em;color:#244dff}
  footer {margin-top:46px;font-size:24px;letter-spacing:-.025em;color:#535d70}
  .knot {position:absolute;top:23px;right:-32px;width:710px;height:584px;
    background:linear-gradient(65deg,#2100e9 12%,#1639fe 46%,#0069ff 83%);
    mask:url('data:image/webp;base64,${knot}') center / contain no-repeat luminance}
</style>
<header>
  <svg width="42" height="38" viewBox="0 0 38 34" fill="#244dff"><path d="${mark}"/></svg>
  <div>divyang<span>.dev</span></div>
</header>
<p>Principal Software Engineer</p>
<h1>Divyang<br>Chauhan<span>.</span></h1>
<footer>Security, AI and software engineering</footer>
<div class="knot"></div>`

const browser = await chromium.launch()
try {
  const page = await browser.newPage({ viewport: { width, height } })
  await page.setContent(html)
  await page.evaluate(() => document.fonts.ready)
  await sharp(await page.screenshot())
    .png({ palette: true, dither: 0 })
    .toFile('public' + url)
} finally {
  await browser.close()
}
