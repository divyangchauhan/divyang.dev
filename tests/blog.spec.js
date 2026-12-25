import { expect, test } from '@playwright/test'
import { readFile } from 'node:fs/promises'

const posts = [
  {
    slug: 'the-test-my-coding-agent-missed',
    title: 'The test my coding agent missed',
  },
  {
    slug: 'why-one-logout-broke-two-apps',
    title: 'Why one logout broke two apps',
  },
]

for (const width of [320, 1280]) {
  test(`browse both posts and return to the portfolio at ${width}px`, async ({
    page,
  }) => {
    const errors = []
    page.on('pageerror', (error) => errors.push(error.message))
    page.on('console', (event) => {
      if (event.type() === 'error') errors.push(event.text())
    })
    await page.setViewportSize({ width, height: 800 })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/#blog')
    const blog = page.getByRole('region', { name: 'Blog' })
    const byTitle = ({ title }) => page.getByRole('link', { name: title })
    const navLink = page.locator('#main-links a[href="/blog"]')
    for (const post of posts) {
      await expect(byTitle(post)).toHaveAttribute('href', `/blog/${post.slug}`)
    }
    if (width === 320) {
      await page.getByRole('button', { name: 'Toggle color theme' }).click()
    }
    await byTitle(posts[0]).click()
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      posts[0].title,
    )
    await page.goBack()
    await expect(page).toHaveURL('/#blog')
    await expect(blog.getByRole('heading', { name: 'Blog' })).toBeInViewport()
    await blog.getByRole('link', { name: 'All posts' }).click()
    await expect(page).toHaveURL('/blog')
    await expect(navLink).toHaveAttribute('aria-current', 'location')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Blog')
    await expect(blog.getByRole('article')).toHaveCount(posts.length)
    await byTitle(posts[0]).click()
    for (const [idx, post] of posts.entries()) {
      await expect(page).toHaveURL('/blog/' + post.slug)
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(
        post.title,
      )
      await expect(navLink).toHaveAttribute('aria-current', 'location')
      await expect(page.locator('main article pre').first()).toBeVisible()
      if (width === 320)
        await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
      await page.evaluate(() => document.fonts.ready)
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBe(width)
      if (idx === 0) await byTitle(posts[1]).click()
    }
    await page.getByRole('link', { name: 'All posts' }).click()
    await expect(page).toHaveURL('/blog')
    await page.getByRole('link', { name: 'Back to portfolio' }).click()
    await expect(page).toHaveURL('/#blog')
    await expect(blog.getByRole('heading', { name: 'Blog' })).toBeInViewport()
    expect(errors).toEqual([])
  })
}

test('post metadata is available before hydration and matches the sitemap', async ({
  request,
}) => {
  const site = 'https://www.divyang.dev'
  const sitemap = await (await request.get('/sitemap.xml')).text()
  for (const { slug, title } of posts) {
    const path = '/blog/' + slug
    const html = await (await request.get(path)).text()
    expect(sitemap).toContain(`<loc>${site + path}</loc>`)
    expect(html).toContain(`<title>${title} | Divyang Chauhan</title>`)
    expect(html).toContain(`<link rel="canonical" href="${site + path}"`)
    expect(html).toContain('property="og:type" content="article"')
    const schema = JSON.parse(
      html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)?.[1],
    )
    expect(schema).toMatchObject({
      '@type': 'BlogPosting',
      headline: title,
      url: site + path,
      author: { name: 'Divyang Chauhan' },
    })
  }
})

test('a missing article gets the server-rendered 404 page', async ({
  request,
}) => {
  const missing = await request.get('/blog/missing-post')
  expect(missing.status()).toBe(404)
  expect(await missing.text()).toContain('<h1>Page not found</h1>')
})

test('the cookie article downloads the same example the suite runs', async ({
  page,
}) => {
  await page.goto('/blog/' + posts[1].slug)
  const download = page.waitForEvent('download')
  await page.getByRole('link', { name: 'Download the Playwright test' }).click()
  const file = await download
  expect(file.suggestedFilename()).toBe('cookie-scope.spec.js')
  expect(await readFile(await file.path(), 'utf8')).toBe(
    await readFile('public/examples/cookie-scope.spec.js', 'utf8'),
  )
})
