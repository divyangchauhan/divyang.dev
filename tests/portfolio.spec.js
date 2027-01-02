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
  }) => {
    const errors = []
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text())
    })
    page.on('pageerror', (error) => errors.push(error.message))

    await page.setViewportSize(viewport)
    await loadPortfolio(page)

    // Expand the widest case study — the two-column grid is the likeliest
    // source of horizontal overflow on narrow screens.
    await page.getByRole('button', { name: 'Desktop', exact: true }).click()
    await projectCard(page, 'Cooperative Ledger')
      .getByRole('button', { name: 'Read case study for Cooperative Ledger' })
      .click()
    await expect(page.getByText('Designing for zero hosting')).toBeVisible()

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
    'Assure',
    'Shruti',
    'Mushak',
    'Tigress',
  ])

  await expect(page.locator('#work .filters button')).toHaveText([
    'Selected',
    'Security',
    'AI',
    'Desktop',
    'All',
  ])
  const count = page.locator('#work').getByRole('status')
  await expect(count).toHaveText('Selected projects, 4 of 8 case studies')
  await page.getByRole('button', { name: 'Desktop' }).click()
  await expect(count).toHaveText('Desktop projects, 3 of 8 case studies')
  await expect(cardTitles(page)).toHaveText([
    'Shruti',
    'Mushak',
    'Cooperative Ledger',
  ])

  await page.getByRole('button', { name: 'Security' }).click()
  await expect(cardTitles(page)).toHaveText(['Assure', 'Pramana', 'Tigress'])

  await page.getByRole('button', { name: 'AI', exact: true }).click()
  await expect(cardTitles(page)).toHaveText([
    'Shruti',
    'Pramana',
    'DiffVouch',
    'Tarpan',
  ])

  for (const name of ['Pramana', 'DiffVouch', 'Tarpan']) {
    await expect(
      projectCard(page, name).getByRole('link'),
    ).toHaveAccessibleName(`GitHub, ${name}`)
  }

  await page.getByRole('button', { name: 'All', exact: true }).click()
  await expect(count).toHaveText('All projects, 8 of 8 case studies')
  await expect(cardTitles(page)).toHaveText([
    'Assure',
    'Shruti',
    'Mushak',
    'Cooperative Ledger',
    'Pramana',
    'DiffVouch',
    'Tarpan',
    'Tigress',
  ])
  await projectCard(page, 'Tarpan').getByRole('button').click()
  await expect(
    page.getByRole('region', { name: 'Tarpan case study' }),
  ).toBeVisible()

  await page.getByRole('link', { name: 'Back to filters' }).press('Enter')
  await page.keyboard.press('Tab')
  const selectedButton = page.getByRole('button', {
    name: 'Selected',
    exact: true,
  })
  await expect(selectedButton).toBeFocused()
  await selectedButton.click()
  await expect(page.locator('.bp-case')).toHaveCount(0)
  await expect(selectedButton).toHaveAttribute('aria-pressed', 'true')
  await expect(cardTitles(page)).toHaveCount(4)
})

test('narrow project filters leave room for keyboard focus and touch', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 720 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await loadPortfolio(page)
  await page.evaluate(() => document.fonts.ready)
  await page.locator('.bp-navlinks [href="#work"]').click()
  const filters = page.getByRole('group', { name: 'Project categories' })
  for (const button of await filters.getByRole('button').all()) {
    await page.keyboard.press('Tab')
    await expect(button).toBeFocused()
    const bounds = await button.boundingBox()
    expect(bounds.width).toBeGreaterThanOrEqual(44)
    expect(bounds.height).toBeGreaterThanOrEqual(44)
    await page.keyboard.press('Enter')
    await expect(button).toHaveAttribute('aria-pressed', 'true')
    await expect(button).toBeInViewport({ ratio: 1 })
  }
  await expect(cards(page)).toHaveCount(8)
  const changeCategory = page
    .locator('.project-grid')
    .getByRole('link', { name: 'Back to filters' })
  await changeCategory.press('Enter')
  await page.keyboard.press('Tab')
  await expect(filters.getByRole('button', { name: 'Selected' })).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(changeCategory).toHaveCount(0)
  await expect(cards(page)).toHaveCount(4)
})

test('case studies expand one at a time', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await loadPortfolio(page)

  await page.getByRole('button', { name: 'Desktop', exact: true }).click()
  const ledger = projectCard(page, 'Cooperative Ledger')
  const assure = projectCard(page, 'Shruti')
  const ledgerToggle = ledger.locator('button[aria-expanded]')
  const assureToggle = assure.locator('button[aria-expanded]')

  await expect(ledgerToggle).toHaveAttribute('aria-expanded', 'false')
  await expect(page.getByText('Designing for zero hosting')).toHaveCount(0)

  await ledgerToggle.click()
  await expect(ledgerToggle).toHaveAttribute('aria-expanded', 'true')
  await expect(ledgerToggle).toHaveAccessibleName(
    'Close case study for Cooperative Ledger',
  )
  const study = page.getByRole('region', {
    name: 'Cooperative Ledger case study',
  })
  await expect(study.getByText('STACK & FACTS')).toBeVisible()
  await expect(study.getByText('Hosting cost', { exact: true })).toBeVisible()

  // Re-selecting the active category leaves the reader in the current study.
  await page.getByRole('button', { name: 'Desktop', exact: true }).click()
  await expect(study).toBeVisible()

  // Opening another card closes the first.
  await assureToggle.click()
  await expect(assureToggle).toHaveAttribute('aria-expanded', 'true')
  await expect(ledgerToggle).toHaveAttribute('aria-expanded', 'false')
  await expect(page.getByText('The microphone bug')).toBeVisible()

  await assureToggle.click()
  await expect(assureToggle).toHaveAttribute('aria-expanded', 'false')
  await expect(page.getByText('The microphone bug')).toHaveCount(0)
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
    page.locator('#top').getByText('Principal Software Engineer', {
      exact: true,
    }),
  ).toBeVisible()
  await expect(page.locator('#top p')).toHaveText(
    'I build software with a focus on security and AI.',
  )

  await page.getByRole('link', { name: 'View the work' }).click()
  await expect(page).toHaveURL(/#work$/)
  await expect(page.locator('#work')).toBeInViewport()

  await page.getByRole('button', { name: 'Desktop', exact: true }).click()
  await projectCard(page, 'Cooperative Ledger').getByRole('button').click()
  await expect(
    page.getByRole('link', {
      name: 'View on GitHub, Cooperative Ledger',
    }),
  ).toHaveAttribute(
    'href',
    'https://github.com/divyangchauhan/cooperative-ledger',
  )

  await expect(page.getByRole('link', { name: 'Tarpan' })).toHaveAttribute(
    'href',
    'https://github.com/divyangchauhan/Tarpan',
  )

  await expect(
    projectCard(page, 'Cooperative Ledger').getByRole('link', {
      name: 'Microsoft Store, Cooperative Ledger',
    }),
  ).toHaveAttribute('href', 'https://apps.microsoft.com/detail/9N0N11RTMWHM')

  await page.getByRole('button', { name: 'Selected', exact: true }).click()
  await expect(
    projectCard(page, 'Assure').getByRole('link', {
      name: /NST Platform/,
    }),
  ).toHaveAttribute('href', 'https://www.nstcyber.ai/nst-platform')
  const experience = page.locator('#experience')
  await expect(
    experience.getByRole('heading', {
      name: '5+ years building production systems',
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
    'Divyang Chauhan, Principal Software Engineer. I build software with a focus on security and AI.',
  )
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    'https://www.divyang.dev',
  )

  await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute(
    'content',
    '#f6f7fb',
  )
})

test('the Shruti post links from the blog and the case study and keeps the benchmark in scope', async ({
  page,
}) => {
  const path = '/blog/shruti-latency'
  const title = "How I cut Shruti's wait after dictation by 95%"
  await page.setViewportSize({ width: 320, height: 720 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await loadPortfolio(page)
  await projectCard(page, 'Shruti').getByRole('button').click()
  await expect(
    page
      .getByRole('region', { name: 'Shruti case study' })
      .getByRole('link', { name: title }),
  ).toHaveAttribute('href', path)
  await page.locator('#blog').getByRole('link', { name: title }).click()
  await expect(page).toHaveURL(path)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(title)
  await expect(page.locator('pre code')).toHaveText(
    '// Replay 32 ms blocks after Stop.',
  )
  await expect(
    page.getByRole('link', { name: 'Shruti', exact: true }),
  ).toHaveAttribute('href', 'https://github.com/divyangchauhan/Shruti')
  await expect(
    page.getByRole('link', { name: /speech sample/ }),
  ).toHaveAttribute(
    'href',
    'https://github.com/ggml-org/whisper.cpp/blob/5ed76e9a079962f1c85cfce44edd325c27ef1f97/samples/jfk.wav',
  )
  const article = page.getByRole('article')
  await expect(article).toContainText('the same Intel Core Ultra 9 285H CPU')
  await expect(article).toContainText(
    'The 95% figure is for the 11-second clip on this machine.',
  )
  const chart = page.getByRole('figure')
  await expect(chart).toContainText('5 runs')
  await expect(chart).toContainText('3 runs')
  await expect(chart.locator('.latency-row strong')).toHaveText([
    '1,576 ms',
    '81 ms',
    '5,148 ms',
    '179 ms',
  ])
  for (const width of [320, 768, 1440]) {
    await page.setViewportSize({ width, height: 800 })
    const bars = await chart
      .locator('.latency-track span')
      .evaluateAll((elements) =>
        elements.map((bar) => bar.getBoundingClientRect().width),
      )
    for (const [i, ms] of [1576, 81, 5148, 179].entries()) {
      expect(bars[i] / bars[2]).toBeCloseTo(ms / 5148, 3)
    }
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(width)
  }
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
    '/og-image-2026-12-30.png',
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
  expect(manifest.theme_color).toBe('#f6f7fb')
  expect(manifest.icons.some((icon) => icon.purpose === 'maskable')).toBe(true)

  for (const icon of manifest.icons) {
    const response = await page.request.get(icon.src)
    expect(response.status(), icon.src).toBe(200)
  }

  // Sitemap and robots have to agree with the routes the app actually serves.
  const sitemap = await (await page.request.get('/sitemap.xml')).text()
  expect(sitemap).toContain('<loc>https://www.divyang.dev</loc>')
  expect(sitemap).toContain('<loc>https://www.divyang.dev/resume</loc>')
  expect(sitemap).toContain(
    '<loc>https://www.divyang.dev/blog/shruti-latency</loc>',
  )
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
  const blog = await head('/blog')
  const post = await head('/blog/shruti-latency')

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

  expect(blog.title).toBe('Blog — Divyang Chauhan')
  expect(blog.canonical).toBe('https://www.divyang.dev/blog')
  expect(blog.meta['og:url']).toBe(blog.canonical)
  expect(post.title).toContain('How I cut Shruti')
  expect(post.canonical).toBe('https://www.divyang.dev/blog/shruti-latency')
  expect(post.meta['og:url']).toBe(post.canonical)
  expect(post.meta['og:type']).toBe('article')
  expect(post.meta['og:description']).toContain('11-second clip')

  // Next merges metadata shallowly, so a page that declares its own openGraph
  // or twitter object silently drops the site-wide card image unless it spreads
  // it back in. Every route must still carry a full large-summary card.
  for (const [name, route] of [
    ['home', home],
    ['resume', resume],
    ['blog', blog],
    ['post', post],
  ]) {
    expect(route.meta['og:image'], name).toBe(
      'https://www.divyang.dev/og-image-2026-12-30.png',
    )
    expect(route.meta['og:image:width'], name).toBe('1200')
    expect(route.meta['og:image:height'], name).toBe('630')
    expect(route.meta['og:site_name'], name).toBe('Divyang Chauhan')
    expect(route.meta['twitter:card'], name).toBe('summary_large_image')
    expect(route.meta['twitter:image'], name).toBe(
      'https://www.divyang.dev/og-image-2026-12-30.png',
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

  expect(thirdParty).toEqual([])

  // Every weight the design uses has to have actually loaded, or the page
  // silently falls back to system-ui and the whole layout shifts. This list is
  // the contract with the imports in src/main.jsx — the app sets only 600 and
  // 700, and inherits 400 for body copy.
  const missing = await page.evaluate(() =>
    [
      '400 16px "IBM Plex Sans"',
      '600 16px "IBM Plex Sans"',
      '700 16px "IBM Plex Sans"',
      '400 16px "IBM Plex Mono"',
      '600 16px "IBM Plex Mono"',
    ].filter((face) => !document.fonts.check(face)),
  )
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

  const response = await page.request.get('/og-image-2026-12-30.png')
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
      ['Blog', 'blog'],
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

test('mobile navigation keeps the links visible and restores the brand on keyboard focus', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.setViewportSize({ width: 320, height: 568 })
  await loadPortfolio(page)
  const brand = page.locator('.brand')
  const projects = page.locator('.bp-navlinks a[href="#work"]')
  await expect(brand).toBeInViewport()
  await projects.click()
  await expect(brand).not.toBeInViewport()
  await expect(projects).toBeInViewport({ ratio: 1 })
  await projects.click()
  await expect(projects).toHaveAttribute('aria-current', 'location')
  await projects.focus()
  await page.keyboard.press('Shift+Tab')
  await expect(brand).toBeFocused()
  await expect(brand).toBeInViewport({ ratio: 1 })
  await page.keyboard.press('Enter')
  await expect(page.locator('#top h1')).toBeInViewport()
  await page.locator('.footer-line a').click()
  await expect(brand).toBeInViewport({ ratio: 1 })
})

test('navigation tracks scrolling and distinguishes links that land at the bottom', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.setViewportSize({ width: 1440, height: 1200 })
  await loadPortfolio(page)
  const current = page.locator('.bp-navlinks [aria-current="location"]')
  await expect(current).toHaveCount(0)
  await page.locator('.bp-navlinks a[href="#work"]').click()
  await expect(current).toHaveAttribute('href', '#work')
  await page.locator('#blog').evaluate((section) => section.scrollIntoView())
  await expect(current).toHaveAttribute('href', '#blog')

  for (const hash of ['#work', '#skills', '#contact', '#skills']) {
    await page.locator(`.bp-navlinks a[href="${hash}"]`).click()
    await expect(current).toHaveAttribute('href', hash)
  }
  await page
    .locator('#experience')
    .evaluate((element) => element.scrollIntoView())
  await expect(current).toHaveAttribute('href', '#experience')
  await page.evaluate(() => window.scrollTo(0, 0))
  await expect(current).toHaveCount(0)

  // Contact has more space above its heading than the other sections.
  await page.setViewportSize({ width: 740, height: 350 })
  const contact = page.locator('.bp-navlinks a[href="#contact"]')
  await contact.click()
  await expect(current).toHaveAttribute('href', '#contact')
  await contact.click()
  await expect(current).toHaveAttribute('href', '#contact')
})

for (const id of ['work', 'blog', 'experience', 'skills']) {
  test(`browser Back from the résumé restores #${id} below the nav`, async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await loadPortfolio(page)
    await page.locator(`.bp-navlinks a[href="#${id}"]`).click()
    const heading = page.locator(`#${id} h2`)
    await expect(heading).toBeInViewport()
    await page
      .locator('.bp-nav')
      .getByRole('link', { name: 'Résumé', exact: true })
      .click()
    await expect(page.locator('.bp-sheet')).toBeVisible()
    await page.goBack()
    await expect(page).toHaveURL(`/#${id}`)
    await expect(page.locator('.bp-navlinks [aria-current]')).toHaveAttribute(
      'href',
      `#${id}`,
    )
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

  await page.locator('.bp-nav').getByRole('link', { name: 'Résumé' }).click()
  await expect(page).toHaveURL(/\/resume$/)
  await expect(
    page.getByRole('heading', { level: 1, name: 'Divyang Chauhan' }),
  ).toBeVisible()
  await expect(page.getByText('PROFESSIONAL EXPERIENCE')).toBeVisible()
  await expect(page.getByText('Kleros, Remote')).toBeVisible()

  // Check the HTML résumé content independently of the maintained PDF.
  const sheet = page.locator('.bp-sheet')
  // Screen text can reflow independently of the single printed page.
  await page.evaluate(() => document.fonts.ready)
  await expect(sheet.locator('li').first()).toHaveCSS('font-size', '16px')
  const sheetBounds = await sheet.boundingBox()
  expect(sheetBounds.width).toBeCloseTo((230 / 25.4) * 96, 0)
  const lastSkill = await sheet
    .locator('.bp-resume-skills p')
    .last()
    .boundingBox()
  expect(lastSkill.y + lastSkill.height).toBeLessThanOrEqual(
    sheetBounds.y + sheetBounds.height,
  )
  await expect(sheet).toContainText(
    'Principal Software Engineer at NST Cyber with 5+ years in backend systems, multi-tenant SaaS and cloud infrastructure.',
  )
  await expect(sheet).toContainText(
    'Owned platform architecture and DevOps across 14 AWS accounts, Azure, and Contabo',
  )
  await expect(sheet).toContainText(
    'Shipped Assure v1 in 3 months. Wrote 80% of the code and onboarded the first 5 enterprise clients.',
  )
  await expect(sheet).not.toContainText('viem')

  // "Download PDF" serves the maintained file, not a window.print() dialog.
  const download = page.getByRole('link', { name: 'Download PDF' })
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

  await page.getByRole('link', { name: 'Back to site' }).click()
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
    page.getByRole('heading', { level: 1, name: 'Page not found' }),
  ).toBeVisible()
  await expect(page.getByText('404', { exact: true })).toBeVisible()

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
  await expect(suggestions.getByRole('link')).toHaveCount(4)
  await expect(
    suggestions.getByRole('link', { name: /Experience/ }),
  ).toHaveAttribute('href', '/#experience')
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

  // Keep both the failed path and the status visible on narrow screens.
  const clipped = await page.locator('.bp-404-req').evaluate((el) => ({
    scrollWidth: el.scrollWidth,
    clientWidth: el.clientWidth,
  }))
  expect(clipped.scrollWidth).toBeLessThanOrEqual(clipped.clientWidth)
})

for (const width of [320, 768, 1280]) {
  test(`switching studies keeps the new content in view at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 720 })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await loadPortfolio(page)
    const first = projectCard(page, 'Assure')
    const last = projectCard(page, 'Tigress')
    await first.locator('button[aria-expanded]').click()
    const filters = await page.locator('.filters').boundingBox()
    const nav = await page.locator('.bp-nav').boundingBox()
    const edge = nav.y + nav.height
    expect(filters.y >= edge || filters.y + filters.height <= edge).toBe(true)
    const toggle = last.locator('button[aria-expanded]')
    await toggle.click()
    await expect(
      page.getByRole('region', { name: 'Assure case study' }),
    ).toHaveCount(0)
    const study = page.getByRole('region', { name: 'Tigress case study' })
    await expect(study).toBeInViewport()
    await expect(async () => {
      const top = (await study.boundingBox()).y
      expect(top).toBeGreaterThanOrEqual(
        (await page.locator('.bp-nav').boundingBox()).height,
      )
      expect(top).toBeLessThan(540)
    }).toPass({ timeout: 3000 })
    await page.keyboard.press('Escape')
    await expect(study).toHaveCount(0)
    await expect(toggle).toBeFocused()
    await expect(toggle).toBeInViewport()
  })
}

test('a long missing URL keeps the 404 status visible on tablets', async ({
  page,
}) => {
  await page.setViewportSize({ width: 768, height: 1024 })
  const path = '/missing/' + 'a'.repeat(60)
  await page.goto(path + '?token=private#fragment')
  const report = page.getByRole('link', { name: 'Report by email' })
  await expect(report).toHaveAttribute('href', /body=%2Fmissing%2F/)
  expect(
    new URL(await report.getAttribute('href')).searchParams.get('body'),
  ).toBe(path)
  const request = page.locator('.bp-404-req')
  await expect(request).toContainText('/missing/' + 'a'.repeat(60))
  expect(
    await request
      .locator('span')
      .first()
      .evaluate((node) => node.scrollWidth <= node.clientWidth),
  ).toBe(true)
  expect(
    await request.evaluate((node) => node.scrollWidth <= node.clientWidth),
  ).toBe(true)
  await expect(request.getByText('→ 404', { exact: true })).toBeInViewport()
})

test('Tab follows the card row before entering an expanded study', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.setViewportSize({ width: 1280, height: 720 })
  await loadPortfolio(page)
  const toggle = projectCard(page, 'Assure').getByRole('button')
  await toggle.press('Enter')
  await page.keyboard.press('Tab')
  await expect(projectCard(page, 'Assure').getByRole('link')).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(projectCard(page, 'Shruti').getByRole('button')).toBeFocused()

  await page.setViewportSize({ width: 375, height: 720 })
  await expect(page.locator('.project:first-child + .bp-case')).toBeVisible()
  await toggle.focus()
  await page.keyboard.press('Tab')
  await page.keyboard.press('Tab')
  await expect(
    page.getByRole('button', { name: 'Close case study', exact: true }),
  ).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(toggle).toBeFocused()
})

test('a long 404 path can be read with the keyboard', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 })
  await page.goto('/missing/' + 'a'.repeat(400))
  const path = page.locator('.bp-404-req span').first()
  await expect(path).toHaveAttribute('tabindex', '0')
  await page.getByRole('link', { name: 'contact', exact: true }).focus()
  await page.keyboard.press('Tab')
  await expect(path).toBeFocused()
  await page.keyboard.press('End')
  await expect
    .poll(() => path.evaluate((node) => node.scrollTop))
    .toBeGreaterThan(0)
})

test('mobile résumé actions stay available and print and download separately', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 720 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/resume')
  await page.evaluate(() => {
    window.print = () => {
      window.printRequested = true
    }
    window.scrollTo(0, document.body.scrollHeight)
  })
  const print = page.getByRole('button', { name: 'Print' })
  const download = page.getByRole('link', { name: 'Download PDF' })
  await expect(print).toBeInViewport()
  await expect(download).toBeInViewport()
  await print.click()
  await expect.poll(() => page.evaluate(() => window.printRequested)).toBe(true)
  const pending = page.waitForEvent('download')
  await download.click()
  const file = await pending
  expect(file.suggestedFilename()).toBe('Divyang-Chauhan-Resume.pdf')
  expect(await file.failure()).toBeNull()
})
