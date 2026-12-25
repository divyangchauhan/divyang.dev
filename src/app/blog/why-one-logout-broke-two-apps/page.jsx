import { cookieScope } from '../../../data/posts'
import Article, { articleMetadata } from '../Article'

export const metadata = articleMetadata(cookieScope)

export default function CookieScope() {
  return (
    <Article post={cookieScope}>
      <p>
        Someone described a logout bug to me. Signing out of one app also cut
        off access to a second system. The clue was in the login response. Both
        apps relied on a single cookie set on their parent domain.
      </p>
      <p>
        I&apos;ll call the two apps Reports and Access. The hostnames and cookie
        values below are made up. We needed to sign people out of Reports and
        leave Access alone.
      </p>
      <h2>One cookie, two hosts</h2>
      <p>
        Suppose a response from <code>reports.example.test</code> sets this
        cookie.
      </p>
      <pre>
        <code>
          Set-Cookie: session=shared; Domain=example.test; Path=/; Secure;
          HttpOnly; SameSite=Lax
        </code>
      </pre>
      <p>
        The browser can send it to both <code>reports.example.test</code> and{' '}
        <code>access.example.test</code>. If you inspect cookies for each host,
        you&apos;ll see the same name and value twice. There&apos;s only one
        entry in the browser&apos;s cookie store.
      </p>
      <p>Try to clear it with this response from Reports.</p>
      <pre>
        <code>
          Set-Cookie: session=; Max-Age=0; Path=/; Secure; HttpOnly;
          SameSite=Lax
        </code>
      </pre>
      <p>
        Without <code>Domain</code>, this expires a cookie that belongs to
        Reports alone. The shared cookie is still there. Add{' '}
        <code>Domain=example.test</code> to{' '}
        <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies#removal_defining_the_lifetime_of_a_cookie">
          match the original cookie
        </a>{' '}
        and the browser removes it for both apps.
      </p>
      <table>
        <caption>Which hosts still have a cookie after logout?</caption>
        <thead>
          <tr>
            <th scope="col">What Reports expires</th>
            <th scope="col">Reports</th>
            <th scope="col">Access</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">A host-only cookie that doesn&apos;t exist</th>
            <td>Yes</td>
            <td>Yes</td>
          </tr>
          <tr>
            <th scope="row">Shared cookie</th>
            <td>No</td>
            <td>No</td>
          </tr>
          <tr>
            <th scope="row">Its own cookie after the fix</th>
            <td>No</td>
            <td>Yes</td>
          </tr>
        </tbody>
      </table>
      <h2>Change what login creates</h2>
      <p>
        We routed cookie creation and deletion through an AWS Lambda function on
        each subdomain. Each app could now set and expire its own cookie.
        Here&apos;s how I&apos;d write the two login responses for this example.
      </p>
      <p>
        On <code>reports.example.test</code>
      </p>
      <pre>
        <code>
          Set-Cookie: __Host-session=reports; Path=/; Secure; HttpOnly;
          SameSite=Lax
        </code>
      </pre>
      <p>
        On <code>access.example.test</code>
      </p>
      <pre>
        <code>
          Set-Cookie: __Host-session=access; Path=/; Secure; HttpOnly;
          SameSite=Lax
        </code>
      </pre>
      <p>
        I like the{' '}
        <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie#cookie_prefixes">
          <code>__Host-</code> prefix
        </a>{' '}
        here. Browsers that support it reject a cookie with that prefix if
        anyone adds a <code>Domain</code> attribute later. They also require
        HTTPS, <code>Secure</code> and <code>Path=/</code>.
      </p>
      <p>Now Reports can expire its own cookie on logout.</p>
      <pre>
        <code>
          Set-Cookie: __Host-session=; Max-Age=0; Path=/; Secure; HttpOnly;
          SameSite=Lax
        </code>
      </pre>
      <p>
        If you&apos;re migrating existing sessions, account for the old parent
        cookie too. Changing the name leaves it in the browser. Move both apps
        off it before you expire it with its original domain and path.
      </p>
      <h2>Run it in Chromium</h2>
      <p>
        <a href="/examples/cookie-scope.spec.js" download>
          Download the Playwright test
        </a>{' '}
        into an empty directory and run these commands. Playwright answers the
        requests locally, so neither hostname needs a DNS record or a running
        server.
      </p>
      <pre>
        <code>{`npm install --save-dev @playwright/test
npx playwright install chromium
npx playwright test cookie-scope.spec.js --browser=chromium`}</code>
      </pre>
      <p>
        The test asks Chromium which cookies apply to each URL using{' '}
        <code>context.cookies</code>. Using <code>document.cookie</code> would
        give you an empty string even before logout because these cookies are{' '}
        <code>HttpOnly</code>.
      </p>
      <p>
        I&apos;d want one more check against the real apps. After logout, the
        Reports server should{' '}
        <a href="https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html#session-expiration">
          reject the old Reports session
        </a>{' '}
        and Access should still accept its own. A browser test with mocked
        responses can&apos;t tell you whether either server did that.
      </p>
    </Article>
  )
}
