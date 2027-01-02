import { expect, test } from '@playwright/test'
import { readFile } from 'node:fs/promises'

const posts = [
  {
    slug: 'shruti-latency',
    title: "How I cut Shruti's wait after dictation by 95%",
  },
  {
    slug: 'the-test-my-coding-agent-missed',
    title: 'The test my coding agent missed',
  },
  {
    slug: 'why-one-logout-broke-two-apps',
    title: 'Why one logout broke two apps',
  },
]

for (const width of [320, 768, 1280]) {
  test(`browse the blog and return to the portfolio at ${width}px`, async ({
    page,
  }) => {
    const errors = []
    page.on('pageerror', (error) => errors.push(error.message))
    page.on('console', (event) => {
      if (event.type() === 'error') errors.push(event.text())
    })
    await page.setViewportSize({ width, height: 800 })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/')
    const menu = page.locator('.bp-navlinks')
    const blogLink = menu.getByRole('link', { name: 'Blog', exact: true })
    await expect(blogLink).toBeInViewport()
    await page.evaluate(() => document.fonts.ready)
    const rows = await menu
      .getByRole('link')
      .evaluateAll((links) =>
        links.map((link) => link.getBoundingClientRect().top),
      )
    expect(new Set(rows).size).toBe(1)
    await blogLink.click()
    await expect(page).toHaveURL('/#blog')
    await expect(blogLink).toHaveAttribute('aria-current', 'location')
    const blog = page.getByRole('region', { name: 'Blog' })
    const byTitle = ({ title }) =>
      page.getByRole('link', { name: title, exact: true })
    await expect(blog.getByRole('article')).toHaveCount(2)
    for (const post of posts.slice(0, 2)) {
      await expect(byTitle(post)).toHaveAttribute('href', `/blog/${post.slug}`)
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
    await expect(blogLink).toHaveAttribute('aria-current', 'location')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Blog')
    await expect(blog.getByRole('article')).toHaveCount(posts.length)
    for (const post of posts) {
      await expect(byTitle(post)).toHaveAttribute('href', `/blog/${post.slug}`)
    }
    await byTitle(posts[0]).click()
    for (const [idx, post] of posts.entries()) {
      await expect(page).toHaveURL('/blog/' + post.slug)
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(
        post.title,
      )
      await expect(blogLink).toHaveAttribute('aria-current', 'location')
      await expect(blogLink).toHaveAttribute('href', '/blog')
      await expect(page.locator('main article pre').first()).toBeVisible()
      await page.evaluate(() => document.fonts.ready)
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBe(width)
      if (idx + 1 < posts.length) await byTitle(posts[idx + 1]).click()
    }
    await page.getByRole('link', { name: 'All posts' }).click()
    await expect(page).toHaveURL('/blog')
    await byTitle(posts[1]).click()
    await expect(page).toHaveURL('/blog/' + posts[1].slug)
    await blogLink.click()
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
  expect(sitemap).toContain(`<loc>${site}/blog</loc>`)
  for (const { slug, title } of posts) {
    const path = '/blog/' + slug
    const html = await (await request.get(path)).text()
    expect(sitemap).toContain(`<loc>${site + path}</loc>`)
    expect(html).toContain('property="og:image"')
    expect(html).toContain('name="twitter:card" content="summary_large_image"')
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
  await page.goto('/blog/why-one-logout-broke-two-apps')
  const download = page.waitForEvent('download')
  await page.getByRole('link', { name: 'Download the Playwright test' }).click()
  const file = await download
  expect(file.suggestedFilename()).toBe('cookie-scope.spec.js')
  expect(await readFile(await file.path(), 'utf8')).toBe(
    await readFile('public/examples/cookie-scope.spec.js', 'utf8'),
  )
})
