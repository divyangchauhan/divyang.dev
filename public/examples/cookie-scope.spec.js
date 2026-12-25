// In a folder with @playwright/test and Chromium installed, run
// npx playwright test cookie-scope.spec.js --browser=chromium
import { expect, test } from '@playwright/test'

const reports = 'https://reports.example.test'
const access = 'https://access.example.test'
const flags = 'Path=/; Secure; HttpOnly; SameSite=Lax'
const shared = 'session=shared; Domain=example.test'

// Playwright gives each test a fresh browser context. Neither site needs a server.
test.beforeEach(async ({ context }) => {
  const responses = {
    '/shared': shared,
    '/reports': '__Host-session=reports',
    '/access': '__Host-session=access',
    '/expire': 'session=; Max-Age=0',
    '/expire-shared': 'session=; Domain=example.test; Max-Age=0',
    '/expire-host': '__Host-session=; Max-Age=0',
  }
  await context.route('**/*', (route) => {
    const cookie = responses[new URL(route.request().url()).pathname]
    return route.fulfill({
      headers: cookie ? { 'Set-Cookie': `${cookie}; ${flags}` } : {},
      contentType: 'text/plain',
      body: 'OK',
    })
  })
})

// HttpOnly hides these cookies from document.cookie. Ask the browser instead.
async function cookies(context, origin) {
  return (await context.cookies(origin)).map(
    ({ name, value }) => `${name}=${value}`,
  )
}

test('a parent-domain cookie applies to both hosts', async ({
  page,
  context,
}) => {
  await page.goto(reports + '/shared')
  expect(await cookies(context, reports)).toEqual(['session=shared'])
  expect(await cookies(context, access)).toEqual(['session=shared'])
})

test('expiring the shared cookie requires its original domain', async ({
  page,
  context,
}) => {
  await page.goto(reports + '/shared')
  await page.goto(reports + '/expire')
  expect(await cookies(context, reports)).toEqual(['session=shared'])
  expect(await cookies(context, access)).toEqual(['session=shared'])

  await page.goto(reports + '/expire-shared')
  expect(await cookies(context, reports)).toEqual([])
  expect(await cookies(context, access)).toEqual([])
})

test('logging out of Reports leaves the Access cookie intact', async ({
  page,
  context,
}) => {
  await page.goto(reports + '/reports')
  await page.goto(access + '/access')
  expect(await cookies(context, reports)).toEqual(['__Host-session=reports'])
  expect(await cookies(context, access)).toEqual(['__Host-session=access'])

  await page.goto(reports + '/expire-host')
  expect(await cookies(context, reports)).toEqual([])
  expect(await cookies(context, access)).toEqual(['__Host-session=access'])
})
