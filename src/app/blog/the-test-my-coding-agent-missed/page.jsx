import { codingAgent } from '../../../data/posts'
import Article, { articleMetadata } from '../Article'

export const metadata = articleMetadata(codingAgent)

export default function CodingAgent() {
  return (
    <Article post={codingAgent}>
      <p>
        All 24 Playwright tests passed on the first build of this redesign. Then
        Codex opened this site at 1600 × 1050 and followed the Skills link. The
        blue dot in the menu landed under Contact.
      </p>
      <p>
        The address bar said <code>/#skills</code>. The Skills heading was right
        there. You could have sent me a screenshot cropped just below the
        navigation bar and I would have approved it.
      </p>
      <h2>What did the agent actually test?</h2>
      <p>
        I gave Codex a short brief to redesign this site around security, AI and
        software engineering. It wrote the navigation code and the tests for it.
        One test clicked the Skills link and measured how far the heading landed
        below the sticky header. If the menu covered even the first pixel of the
        heading, the test failed.
      </p>
      <p>
        The test never asked which link the menu marked as current. A separate
        check across screen sizes turned up two different answers for the same
        click.
      </p>
      <table>
        <caption>After clicking Skills, before the fix</caption>
        <thead>
          <tr>
            <th scope="col">Window</th>
            <th scope="col">Left to scroll</th>
            <th scope="col">Active link</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">1280 × 800</th>
            <td>188 px</td>
            <td>Skills</td>
          </tr>
          <tr>
            <th scope="row">1600 × 1050</th>
            <td>0 px</td>
            <td>Contact</td>
          </tr>
        </tbody>
      </table>
      <p>
        The code assumed that if you hit the bottom of the page, you were
        reading Contact. In the taller window, the browser ran out of page with
        the Skills heading still 159 pixels below the top of the screen. Both
        sections fit. Clicking Contact changed the URL without moving the page a
        single pixel.
      </p>
      <h2>The prompt I&apos;d use now</h2>
      <p>
        Asking Codex to rerun the same test at 1600 × 1050 would get me another
        pass. The header was 80 pixels high, leaving a gap of 79 pixels. The
        test accepted any gap under 120 pixels as long as the heading was
        visible.
      </p>
      <p>I&apos;d give the agent a specific way to prove the menu wrong.</p>
      <blockquote>
        Find a window size where Skills and Contact land at the same scroll
        position. Click Skills, Contact, then Skills again. After each click,
        report the URL, the selected link and the pixels left to scroll. Before
        editing the navigation code, show me a failing test that expects the
        link I clicked to be selected.
      </blockquote>
      <p>
        That last click matters. Contact was already selected by mistake.
        Clicking it once could make a broken menu look correct. Going back to
        Skills forces the selection to change without a scroll event.
      </p>
      <p>
        The regression test uses a slightly taller window so both headings stay
        in view. Here&apos;s the Playwright code.
      </p>
      <pre>
        <code>{`await page.setViewportSize({ width: 1600, height: 1100 })
await page.emulateMedia({ reducedMotion: 'reduce' })
await page.goto('/')
const nav = page.getByRole('navigation', {
  name: 'Main navigation',
})

for (const name of ['Skills', 'Contact', 'Skills']) {
  const link = nav.getByRole('link', { name, exact: true })
  await link.click()
  await expect(page.locator('#contact h2')).toBeInViewport()
  await expect(page.locator('#skills h2')).toBeInViewport()
  await expect(link).toHaveAttribute(
    'aria-current', 'location'
  )
}`}</code>
      </pre>
      <p>
        The menu now listens for <code>hashchange</code>. Try it on the{' '}
        <a href="/#skills">Skills section</a> in a tall window. Switch between
        Skills and Contact and watch the dot move while the page stays put. In a
        shorter window, scroll the Skills heading behind the header. Contact
        takes over at the bottom, even if the URL still says{' '}
        <code>#skills</code>.
      </p>
      <p>
        When I review a test an agent wrote, I look at where it got the expected
        answer. Here it comes straight from the click. If the test computed the
        active link from the scroll position, the agent could put the same bug
        in both files and get a green build.
      </p>
    </Article>
  )
}
