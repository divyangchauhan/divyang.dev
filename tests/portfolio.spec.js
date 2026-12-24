import { expect, test } from '@playwright/test'

const viewports = [
  { name: 'desktop', width: 1440, height: 1000 },
  { name: 'laptop', width: 1280, height: 720 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'mobile-414', width: 414, height: 896 },
  { name: 'mobile-375', width: 375, height: 812 },
  { name: 'mobile-320', width: 320, height: 720 },
]

// IBM Plex is bundled from @fontsource, so there is no font CDN to stub out or
// to make these assertions flaky. `fonts are self-hosted` guards that.
async function loadPortfolio(page) {
  await page.goto('/', { waitUntil: 'domcontentloaded' })
  await page.locator('#work').waitFor()
}

const cards = (page) => page.locator('#work article')
const projectCard = (page, name) =>
  cards(page).filter({ has: page.getByRole('heading', { name, exact: true }) })
const cardTitles = (page) => page.locator('#work article h3')

for (const viewport of viewports) {
  test(`${viewport.name} layout has no overflow or console errors`, async ({
    page,
  }, testInfo) => {
    const errors = []
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text())
    })
    page.on('pageerror', (error) => errors.push(error.message))

    await page.setViewportSize(viewport)
    await loadPortfolio(page)
    await page.evaluate(() => document.fonts.ready)
    if (['desktop', 'mobile-375'].includes(viewport.name)) {
      await page.screenshot({
        path: testInfo.outputPath('portfolio.png'),
        fullPage: true,
      })
    }

    // Long case studies must scroll inside the popup at every viewport size.
    await projectCard(page, 'Cooperative Ledger')
      .getByRole('button', { name: 'Read case study' })
      .click()
    const dialog = page.getByRole('dialog', {
      name: 'Cooperative Ledger',
      exact: true,
    })
    await expect(dialog).toBeVisible()
    await expect(
      dialog.getByRole('heading', { name: 'Cooperative Ledger', exact: true }),
    ).toBeFocused()
    const popup = await dialog.evaluate((element) => {
      const bounds = element.getBoundingClientRect()
      return {
        clientWidth: element.clientWidth,
        scrollWidth: element.scrollWidth,
        top: bounds.top,
        bottom: bounds.bottom,
        left: bounds.left,
        right: bounds.right,
      }
    })
    expect(popup.scrollWidth).toBeLessThanOrEqual(popup.clientWidth)
    expect(popup.top).toBeGreaterThanOrEqual(0)
    expect(popup.bottom).toBeLessThanOrEqual(viewport.height)
    expect(popup.left).toBeGreaterThanOrEqual(0)
    expect(popup.right).toBeLessThanOrEqual(viewport.width)
    if (['desktop', 'mobile-375'].includes(viewport.name)) {
      await page.screenshot({ path: testInfo.outputPath('case-study.png') })
    }
    await dialog.evaluate((element) => {
      element.scrollTop = element.scrollHeight
    })
    await expect(
      dialog.getByRole('button', { name: 'Close case study' }),
    ).toBeInViewport()
    await expect(
      dialog.getByRole('link', {
        name: /github\.com\/divyangchauhan\/cooperative-ledger/,
      }),
    ).toBeInViewport()

    const dimensions = await page.evaluate(() => ({
      clientWidth: document.documentElement.clientWidth,
      scrollWidth: document.documentElement.scrollWidth,
    }))

    expect(dimensions.scrollWidth).toBeLessThanOrEqual(dimensions.clientWidth)
    expect(errors).toEqual([])
  })
}

test('work filters narrow the card list by tag', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await loadPortfolio(page)

  await expect(cardTitles(page)).toHaveText([
    'Shruti',
    'Mushak',
    'Cooperative Ledger',
    'Assure',
  ])

  await page.getByRole('button', { name: 'Distributed' }).click()
  await expect(cardTitles(page)).toHaveText(['Assure'])

  await page.getByRole('button', { name: 'Shipped' }).click()
  await expect(cardTitles(page)).toHaveText([
    'Shruti',
    'Mushak',
    'Cooperative Ledger',
    'Assure',
  ])

  await page.getByRole('button', { name: 'Platform', exact: true }).click()
  await expect(cardTitles(page)).toHaveText([
    'Shruti',
    'Mushak',
    'Cooperative Ledger',
    'Assure',
  ])

  await page.getByRole('button', { name: 'Security' }).click()
  await expect(cardTitles(page)).toHaveText(['Assure'])

  await page.getByRole('button', { name: 'Applied AI' }).click()
  await expect(cardTitles(page)).toHaveText(['Shruti'])

  const allButton = page.getByRole('button', { name: 'All', exact: true })
  await allButton.click()
  await expect(allButton).toHaveAttribute('aria-pressed', 'true')
  await expect(cardTitles(page)).toHaveCount(4)
})

test('case studies open in a modal without expanding the cards', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await loadPortfolio(page)
  const ledger = projectCard(page, 'Cooperative Ledger')
  const trigger = ledger.getByRole('button', { name: 'Read case study' })
  const initialHeight = await ledger.evaluate((element) => element.offsetHeight)
  await expect(trigger).toHaveAttribute('aria-haspopup', 'dialog')
  await trigger.click()

  const dialog = page.getByRole('dialog', {
    name: 'Cooperative Ledger',
    exact: true,
  })
  await expect(dialog).toBeVisible()
  await expect(dialog.getByText('STACK & FACTS')).toBeVisible()
  await expect(dialog.getByText('Hosting cost', { exact: true })).toBeVisible()
  expect(
    await page
      .locator('.project')
      .nth(2)
      .evaluate((element) => element.offsetHeight),
  ).toBe(initialHeight)
  await expect(page.locator('html')).toHaveCSS('overflow', 'hidden')
  await expect(page).toHaveURL('/')

  await dialog.getByRole('button', { name: 'Close case study' }).click()
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await expect(trigger).toBeFocused()
  await expect(page.locator('html')).not.toHaveCSS('overflow', 'hidden')

  const assureTrigger = projectCard(page, 'Assure').getByRole('button', {
    name: 'Read case study',
  })
  await assureTrigger.click()
  await expect(
    page.getByRole('dialog', { name: 'Assure', exact: true }),
  ).toBeVisible()
  await expect(page.getByText('MULTI-TENANCY & DATA RESIDENCY')).toBeVisible()
  await expect(page.getByText('DESIGNING FOR ZERO HOSTING')).toHaveCount(0)
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await expect(assureTrigger).toBeFocused()

  await trigger.click()
  await expect(dialog).toBeVisible()
  await page.mouse.click(5, 5)
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await expect(trigger).toBeFocused()
})

test('copy, anchors, outbound links, and metadata are correct', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await loadPortfolio(page)

  await expect(page).toHaveTitle(
    'Divyang Chauhan — Principal Software Engineer',
  )
  await expect(
    page.getByRole('heading', { level: 1, name: 'Divyang Chauhan' }),
  ).toBeVisible()
  await expect(
    page.getByRole('img', { name: /Five-layer platform architecture/ }),
  ).toBeVisible()
  await expect(
    page.locator('#top').getByText('Principal Software Engineer', {
      exact: true,
    }),
  ).toBeVisible()

  await page.getByRole('link', { name: 'View the work' }).click()
  await expect(page).toHaveURL(/#work$/)
  await expect(page.locator('#work')).toBeInViewport()

  await projectCard(page, 'Cooperative Ledger').getByRole('button').click()
  await expect(
    page.getByRole('link', {
      name: /github\.com\/divyangchauhan\/cooperative-ledger/,
    }),
  ).toHaveAttribute(
    'href',
    'https://github.com/divyangchauhan/cooperative-ledger',
  )

  await page.getByRole('button', { name: 'Close case study' }).click()

  await expect(
    projectCard(page, 'Assure').getByRole('link', {
      name: /View NST Platform/,
    }),
  ).toHaveAttribute('href', 'https://www.nstcyber.ai/nst-platform')
  await expect(page.getByRole('link', { name: 'Tarpan' })).toHaveAttribute(
    'href',
    'https://github.com/divyangchauhan/Tarpan',
  )

  await expect(
    projectCard(page, 'Cooperative Ledger').getByRole('link', {
      name: 'Available on Microsoft Store',
    }),
  ).toHaveAttribute('href', 'https://apps.microsoft.com/detail/9N0N11RTMWHM')

  const experience = page.locator('#experience')
  await expect(
    experience.getByRole('heading', {
      name: 'A little more every day.',
    }),
  ).toBeVisible()
  await expect(
    experience.getByRole('heading', { name: 'Kleros' }),
  ).toBeVisible()
  await expect(
    experience.getByRole('heading', { name: 'NST Cyber' }),
  ).toHaveCount(2)
  await expect(
    experience.getByRole('link', { name: 'View résumé' }),
  ).toHaveAttribute('href', '/resume')

  await expect(
    page.getByRole('link', { name: 'divyang@divyang.dev' }),
  ).toHaveAttribute('href', 'mailto:divyang@divyang.dev')
  const contact = page.locator('#contact')
  await expect(contact.getByRole('link', { name: /^GitHub/ })).toHaveAttribute(
    'href',
    'https://github.com/divyangchauhan',
  )
  await expect(
    contact.getByRole('link', { name: /^LinkedIn/ }),
  ).toHaveAttribute('href', 'https://linkedin.com/in/divyangchauhan')
  await expect(
    contact.getByRole('link', { name: /^Twitter \/ X/ }),
  ).toHaveAttribute('href', 'https://x.com/divyangjchauhan')
  await expect(contact.getByRole('link', { name: /^Résumé/ })).toHaveAttribute(
    'href',
    '/resume',
  )

  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    'content',
    'Divyang Chauhan, Principal Software Engineer. I build software, from backend systems and cloud infrastructure to everyday desktop tools.',
  )
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    'https://www.divyang.dev',
  )

  await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute(
    'content',
    '#f4f3ed',
  )
})

test('icons, manifest, and crawler files are served and consistent', async ({
  page,
}) => {
  await loadPortfolio(page)

  // Every icon the head and the manifest promise must actually exist —
  // regenerating the mark has broken these before.
  const assets = [
    '/favicon.svg',
    '/favicon-32.png',
    '/favicon.ico',
    '/apple-touch-icon.png',
    '/icon-192.png',
    '/icon-512.png',
    '/icon-maskable-512.png',
    '/site.webmanifest',
    '/robots.txt',
    '/sitemap.xml',
    '/indexnow-key.txt',
    '/og-image-2026-12-layers.png',
    '/assets/Divyang-Chauhan-Resume.pdf',
  ]

  for (const asset of assets) {
    const response = await page.request.get(asset)
    expect(response.status(), asset).toBe(200)
  }

  // The favicon must carry its letter as a <path>: a favicon cannot fetch a
  // webfont, so a <text> element would render in a different face per platform.
  const favicon = await (await page.request.get('/favicon.svg')).text()
  // Comments are stripped first — favicon.svg documents this very rule, and the
  // note itself mentions <text>.
  const faviconMarkup = favicon.replace(/<!--[\s\S]*?-->/g, '')
  expect(faviconMarkup).toContain('<path')
  expect(faviconMarkup).not.toContain('<text')

  const manifest = await (await page.request.get('/site.webmanifest')).json()
  expect(manifest.start_url).toBe('/')
  expect(manifest.theme_color).toBe('#f4f3ed')
  expect(manifest.icons.some((icon) => icon.purpose === 'maskable')).toBe(true)

  for (const icon of manifest.icons) {
    const response = await page.request.get(icon.src)
    expect(response.status(), icon.src).toBe(200)
  }

  // Sitemap and robots have to agree with the routes the app actually serves.
  const sitemap = await (await page.request.get('/sitemap.xml')).text()
  expect(sitemap).toContain('<loc>https://www.divyang.dev</loc>')
  expect(sitemap).toContain('<loc>https://www.divyang.dev/resume</loc>')
  expect(sitemap).toMatch(/<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/)

  const robots = await (await page.request.get('/robots.txt')).text()
  expect(robots).toContain('Sitemap: https://www.divyang.dev/sitemap.xml')

  const indexNowKey = await (await page.request.get('/indexnow-key.txt')).text()
  expect(indexNowKey.trim()).toMatch(/^[a-zA-Z0-9-]{8,128}$/)
})

// Social scrapers and crawlers do not run JavaScript, so everything below is
// asserted against the raw HTML the server sends — not the hydrated DOM. As an
// SPA this could not pass: every route returned the same index.html.
test('each route serves its own metadata in the raw HTML', async ({
  request,
}) => {
  const head = async (path) => {
    const html = await (await request.get(path)).text()
    const meta = {}
    for (const [, key, value] of html.matchAll(
      /<meta (?:property|name)="((?:og|twitter):[a-z:_]+)" content="([^"]*)"/g,
    )) {
      meta[key] ??= value
    }
    return {
      title: html.match(/<title>([^<]*)<\/title>/)?.[1],
      canonical: html.match(/<link rel="canonical" href="([^"]*)"/)?.[1],
      meta,
    }
  }

  const home = await head('/')
  const resume = await head('/resume')

  expect(home.title).toBe('Divyang Chauhan — Principal Software Engineer')
  expect(home.canonical).toBe('https://www.divyang.dev')
  expect(home.meta['og:url']).toBe('https://www.divyang.dev')

  // The bug this migration fixes: /resume used to serve the homepage's title
  // and claim the homepage as its canonical, while sitemap.xml submitted it as
  // its own URL — a self-contradiction that drops it from the index.
  expect(resume.title).toBe('Résumé — Divyang Chauhan')
  expect(resume.canonical).toBe('https://www.divyang.dev/resume')
  expect(resume.meta['og:url']).toBe('https://www.divyang.dev/resume')
  expect(resume.meta['og:title']).toBe('Résumé — Divyang Chauhan')
  expect(resume.meta['og:description']).not.toBe(home.meta['og:description'])

  // Next merges metadata shallowly, so a page that declares its own openGraph
  // or twitter object silently drops the site-wide card image unless it spreads
  // it back in. Both routes must still carry a full large-summary card.
  for (const [name, route] of [
    ['home', home],
    ['resume', resume],
  ]) {
    expect(route.meta['og:image'], name).toBe(
      'https://www.divyang.dev/og-image-2026-12-layers.png',
    )
    expect(route.meta['og:image:width'], name).toBe('1200')
    expect(route.meta['og:image:height'], name).toBe('630')
    expect(route.meta['og:site_name'], name).toBe('Divyang Chauhan')
    expect(route.meta['twitter:card'], name).toBe('summary_large_image')
    expect(route.meta['twitter:image'], name).toBe(
      'https://www.divyang.dev/og-image-2026-12-layers.png',
    )
  }

  // The résumé body has to be in the HTML too, not just its metadata — it is
  // the page a recruiter is most likely to be sent a link to.
  const resumeHtml = await (await request.get('/resume')).text()
  expect(resumeHtml).toContain('PROFESSIONAL EXPERIENCE')
  expect(resumeHtml).toContain('Kleros, Remote')
})

test('fonts are self-hosted, with no request to a font CDN', async ({
  page,
}) => {
  const thirdParty = []
  page.on('request', (request) => {
    if (/fonts\.(googleapis|gstatic)\.com/.test(request.url())) {
      thirdParty.push(request.url())
    }
  })

  await loadPortfolio(page)
  await page.evaluate(() => document.fonts.ready)

  // Load all bundled weights, including 700 used only by the résumé. A face
  // can be correctly declared but not fetched until a route actually uses it.
  const missing = await page.evaluate(async () => {
    const faces = [
      '400 16px "IBM Plex Sans"',
      '600 16px "IBM Plex Sans"',
      '700 16px "IBM Plex Sans"',
      '400 16px "IBM Plex Mono"',
      '600 16px "IBM Plex Mono"',
    ]
    await Promise.all(faces.map((face) => document.fonts.load(face)))
    return faces.filter((face) => !document.fonts.check(face))
  })
  expect(thirdParty).toEqual([])
  expect(missing).toEqual([])

  // The woff2 files must be served from this origin, not merely declared.
  const faces = await page.evaluate(() =>
    [...document.fonts].map((font) => font.family),
  )
  expect(new Set(faces)).toEqual(new Set(['IBM Plex Sans', 'IBM Plex Mono']))
})

test('the social card matches the dimensions its meta tags declare', async ({
  page,
}) => {
  await loadPortfolio(page)

  const response = await page.request.get('/og-image-2026-12-layers.png')
  expect(response.headers()['content-type']).toBe('image/png')

  // Width and height live in the PNG's IHDR chunk, bytes 16-23.
  const bytes = await response.body()
  const width = bytes.readUInt32BE(16)
  const height = bytes.readUInt32BE(20)

  await expect(page.locator('meta[property="og:image:width"]')).toHaveAttribute(
    'content',
    String(width),
  )
  await expect(
    page.locator('meta[property="og:image:height"]'),
  ).toHaveAttribute('content', String(height))
  expect({ width, height }).toEqual({ width: 1200, height: 630 })

  // The card this replaced was 679 KB of the previous design. Keep it small
  // enough that a scraper on a slow fetch budget still gets it.
  expect(bytes.length).toBeLessThan(250 * 1024)
})

// The nav is sticky, so a raw anchor jump parks the section heading underneath
// it. Landings have to clear the nav at every width, including the narrow ones
// where the links wrap and the nav grows taller.
for (const viewport of [
  { name: 'desktop', width: 1280, height: 900 },
  { name: 'mobile', width: 375, height: 812 },
]) {
  test(`${viewport.name} nav links land sections clear of the sticky nav`, async ({
    page,
  }) => {
    await page.setViewportSize(viewport)

    for (const [label, id] of [
      ['projects', 'work'],
      ['experience', 'experience'],
      ['skills', 'skills'],
    ]) {
      await loadPortfolio(page)
      await page.locator(`.bp-navlinks a[href="#${id}"]`).click()

      await expect(async () => {
        const gap = await page.evaluate((sectionId) => {
          const navBottom = document
            .querySelector('.bp-nav')
            .getBoundingClientRect().bottom
          const heading = document.querySelector(`#${sectionId} h2`)
          // The kicker sits above the h2 and is the first thing clipped.
          const kicker = heading.parentElement.firstElementChild
          return kicker.getBoundingClientRect().top - navBottom
        }, id)

        // Below the nav, and not so far below that the section looks unanchored.
        expect(gap, `${label} clearance`).toBeGreaterThanOrEqual(0)
        expect(gap, `${label} clearance`).toBeLessThan(120)
      }).toPass({ timeout: 5000 })
    }
  })
}

for (const id of ['work', 'experience', 'skills']) {
  test(`browser Back from the résumé restores #${id} below the nav`, async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await loadPortfolio(page)
    await page.locator(`.bp-navlinks a[href="#${id}"]`).click()
    const heading = page.locator(`#${id} h2`)
    await expect(heading).toBeInViewport()
    await page.getByRole('link', { name: 'resume', exact: true }).click()
    await expect(page.locator('.bp-sheet')).toBeVisible()
    await page.goBack()
    await expect(page).toHaveURL(`/#${id}`)
    await expect(heading).toBeInViewport()
    await expect(async () => {
      const gap = await heading.evaluate(
        (node) =>
          node.getBoundingClientRect().top -
          document.querySelector('.bp-nav').getBoundingClientRect().bottom,
      )
      expect(gap).toBeGreaterThanOrEqual(0)
      expect(gap).toBeLessThan(120)
    }).toPass({ timeout: 3000 })
  })
}

test('résumé route renders, links back, and strips chrome for print', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto('/', { waitUntil: 'domcontentloaded' })

  await page.getByRole('link', { name: 'resume' }).click()
  await expect(page).toHaveURL(/\/resume$/)
  await expect(
    page.getByRole('heading', { level: 1, name: 'Divyang Chauhan' }),
  ).toBeVisible()
  await expect(page.getByText('PROFESSIONAL EXPERIENCE')).toBeVisible()
  await expect(page.getByText('Kleros, Remote')).toBeVisible()

  // Check the HTML résumé content independently of the maintained PDF.
  const sheet = page.locator('.bp-sheet')
  // The screen sheet and browser print output must both stay on one custom-size page.
  const sheetBounds = await sheet.boundingBox()
  expect(sheetBounds.width).toBeCloseTo((230 / 25.4) * 96, 0)
  expect(sheetBounds.height).toBeCloseTo((297 / 25.4) * 96, 0)
  await page.evaluate(() => document.fonts.ready)
  const lineCount = (locator) =>
    locator.evaluate((element) => {
      const range = document.createRange()
      range.selectNodeContents(element)
      return new Set(
        [...range.getClientRects()].map((rect) => Math.round(rect.top)),
      ).size
    })
  expect(await lineCount(sheet.locator(':scope > p'))).toBe(3)
  expect(await lineCount(sheet.locator('li').first())).toBe(2)
  expect(await lineCount(sheet.locator('.bp-resume-skills p').first())).toBe(1)
  await expect(sheet).toContainText(
    'Principal Software Engineer at NST Cyber with 5+ years of experience building and owning production backend systems, multi-tenant SaaS, cloud infrastructure, and platform migrations,',
  )
  await expect(sheet).toContainText(
    'Owned platform architecture and DevOps across 14 AWS accounts, Azure, and Contabo',
  )
  await expect(sheet).toContainText(
    'Delivered Assure v1 concept to production in 3 months, authoring 80% of codebase and onboarding first 5 enterprise clients',
  )
  await expect(sheet).not.toContainText('viem')

  // "Download PDF" serves the maintained file, not a window.print() dialog.
  const download = page.getByRole('link', { name: '↓ Download PDF' })
  await expect(download).toHaveAttribute(
    'href',
    '/assets/Divyang-Chauhan-Resume.pdf',
  )
  await expect(download).toHaveAttribute('download', '')
  expect(
    (await page.request.get('/assets/Divyang-Chauhan-Resume.pdf')).status(),
  ).toBe(200)

  const toolbar = page.locator('.bp-no-print')
  await expect(toolbar).toBeVisible()
  await page.emulateMedia({ media: 'print' })
  await expect(toolbar).toBeHidden()
  const printed = (await page.pdf({ preferCSSPageSize: true })).toString(
    'latin1',
  )
  expect([...printed.matchAll(/\/Type \/Page\b/g)]).toHaveLength(1)
  const mediaBox = printed.match(/\/MediaBox \[0 0 ([\d.]+) ([\d.]+)\]/)
  expect(mediaBox).not.toBeNull()
  expect(Number(mediaBox[1])).toBeCloseTo((230 / 25.4) * 72, 0)
  expect(Number(mediaBox[2])).toBeCloseTo((297 / 25.4) * 72, 0)
  await page.emulateMedia({ media: 'screen' })

  const overflow = await page.evaluate(() => ({
    clientWidth: document.documentElement.clientWidth,
    scrollWidth: document.documentElement.scrollWidth,
  }))
  expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.clientWidth)

  await page.getByRole('link', { name: '← back to site' }).click()
  await expect(page).toHaveURL(/\/$/)
  await expect(page.locator('#work')).toHaveCount(1)
})

test('a missing URL gets a real 404 that reports the path and offers a way out', async ({
  page,
}) => {
  // The status matters as much as the page. The old SPA rewrote every unmatched
  // URL to index.html and answered 200, which invites crawlers to index each
  // typo as a duplicate of the home page.
  expect((await page.request.get('/no-such-page')).status()).toBe(404)

  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto('/no-such-page', { waitUntil: 'domcontentloaded' })

  await expect(page).toHaveTitle('Page not found — Divyang Chauhan')
  // Next emits its own noindex here, and the root layout emits the site-wide
  // rule — so what matters is not the tag count but that no tag among them
  // tells a crawler to index this page.
  const robots = await page
    .locator('meta[name="robots"]')
    .evaluateAll((tags) => tags.map((tag) => tag.content))
  expect(robots.length).toBeGreaterThan(0)
  expect(robots.every((rule) => rule.startsWith('noindex'))).toBe(true)
  await expect(
    page.getByRole('heading', {
      level: 1,
      name: 'Nothing here. Plenty elsewhere.',
    }),
  ).toBeVisible()
  await expect(page.getByText('AN UNEXPECTED DETOUR')).toBeVisible()

  // One document is prerendered for every unmatched URL, so the path can only
  // be filled in on the client — it starts as a placeholder.
  const request = page.locator('.bp-404-req')
  await expect(request).toHaveText('GET /no-such-page → 404')

  // Every nav fragment belongs to a section of the home page, so from here they
  // have to travel there first rather than point at nothing on this document.
  for (const [name, hash] of [
    ['projects', '#work'],
    ['experience', '#experience'],
    ['skills', '#skills'],
  ]) {
    await expect(page.getByRole('link', { name, exact: true })).toHaveAttribute(
      'href',
      `/${hash}`,
    )
  }

  const suggestions = page.getByRole('navigation', { name: 'Suggested pages' })
  await expect(suggestions.getByRole('link')).toHaveCount(3)
  await suggestions.getByRole('link', { name: /Projects/ }).click()
  await expect(page).toHaveURL(/\/#work$/)
  await expect(page.locator('#work')).toHaveCount(1)
})

test('the 404 keeps the failed request legible at 320px', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 })
  await page.goto('/no-such-page', { waitUntil: 'domcontentloaded' })

  const overflow = await page.evaluate(() => ({
    clientWidth: document.documentElement.clientWidth,
    scrollWidth: document.documentElement.scrollWidth,
  }))
  expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.clientWidth)

  // The "→ 404" verdict is the point of that line, so at this width it wraps
  // rather than being clipped by the ellipsis that serves wider screens.
  const clipped = await page.locator('.bp-404-req').evaluate((el) => ({
    scrollWidth: el.scrollWidth,
    clientWidth: el.clientWidth,
  }))
  expect(clipped.scrollWidth).toBeLessThanOrEqual(clipped.clientWidth)
})

test('keyboard users can skip navigation, filter projects, and read a case study', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await loadPortfolio(page)
  await page.keyboard.press('Tab')
  await expect(
    page.getByRole('link', { name: 'Skip to content' }),
  ).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.locator('#main-content')).toBeFocused()

  const aiFilter = page.getByRole('button', { name: 'Applied AI', exact: true })
  await aiFilter.focus()
  await page.keyboard.press('Enter')
  await expect(cardTitles(page)).toHaveText(['Shruti'])
  await expect(page.getByRole('status')).toHaveText('01 projects')

  const trigger = projectCard(page, 'Shruti').getByRole('button', {
    name: 'Read case study',
  })
  await trigger.focus()
  await page.keyboard.press('Enter')
  const dialog = page.getByRole('dialog', { name: 'Shruti', exact: true })
  await expect(dialog).toBeVisible()
  await expect(
    dialog.getByRole('heading', { name: 'Shruti', exact: true }),
  ).toBeFocused()

  // Readable content starts focused; tab order reaches the close button and
  // project links, while the background remains inert.
  await page.keyboard.press('Shift+Tab')
  const closeButton = dialog.getByRole('button', { name: 'Close case study' })
  await expect(closeButton).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(
    dialog.getByRole('link', { name: /github\.com\/divyangchauhan\/Shruti/ }),
  ).toBeFocused()
  await page.keyboard.press('Tab')
  const storeLink = dialog.getByRole('link', {
    name: 'Available on Microsoft Store',
  })
  await expect(storeLink).toBeFocused()
  await page
    .locator('.bp-navlinks a')
    .first()
    .evaluate((element) => element.focus())
  await expect(storeLink).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await expect(trigger).toBeFocused()
  await expect(aiFilter).toHaveAttribute('aria-pressed', 'true')

  const layers = page
    .getByRole('img', { name: /Five-layer platform architecture/ })
    .locator(':scope > g')
  await expect(layers).toHaveCount(5)
  for (const layer of await layers.all()) {
    await expect(layer).toHaveCSS('animation-name', 'none')
  }
  await expect(page.locator('html')).toHaveCSS('scroll-behavior', 'auto')
})
