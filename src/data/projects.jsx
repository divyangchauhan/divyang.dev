import { shrutiPost } from './posts'

// Selected products appear first. `tags` drive
// the filter chips; `caseStudy` is what the "Read case study" toggle reveals.
export const projects = [
  {
    id: 'assure',
    name: 'Assure',
    tags: ['selected', 'security'],
    outcome: 'About $200,000 saved a year',
    description:
      'I led a team of nine at NST Cyber. We replaced OutSystems on a platform banks use to triage vulnerabilities.',
    tech: ['TypeScript', 'NestJS', 'AWS', 'Terraform'],
    productLink: {
      href: 'https://www.nstcyber.ai/nst-platform',
      label: 'NST Platform',
    },
    summary:
      'I automated AWS deployments with Terraform. A two-hour job now takes 10\u00a0to\u00a015\u00a0minutes.',
    caseStudy: {
      heading: 'How we separated bank data',
      body: (
        <>
          <p>
            Each bank needed separate storage. I designed the MongoDB schema to
            isolate their data. CASL.js checked access at the supertenant,
            tenant and project levels.
          </p>
          <p>
            A single Angular deployment served every reseller under its own
            brand. Kafka triggered Lambda functions to turn raw scans into
            vulnerability reports and asset inventories.
          </p>
        </>
      ),
      asideHeading: 'OWNERSHIP & IMPACT',
      stack: 'AWS Lambda, MongoDB, CASL.js, Kafka, Cognito, Angular, Cypress',
      metrics: [
        ['My role', 'Founding engineer to team lead'],
        ['Backend code I wrote', 'About 70%'],
        ['Cypress test suite', 'Under 30 minutes'],
      ],
    },
  },
  {
    id: 'shruti',
    name: 'Shruti',
    tags: ['selected', 'ai', 'windows'],
    outcome: 'Offline dictation, no subscription',
    description:
      'My Windows app transcribes speech and fixes punctuation on your device. Pick a model for your accent.',
    tech: ['C#', '.NET 8', 'whisper.cpp', 'llama.cpp'],
    storeUrl: 'https://apps.microsoft.com/detail/9N39R62TTCPS',
    summary: 'My microphone indicator kept minimizing Horizon Zero Dawn.',
    caseStudy: {
      heading: 'The microphone bug',
      body: (
        <>
          <p>
            Shruti was running in the background, and its microphone indicator
            called <code>SetWindowPos</code> every 960 milliseconds to stay on
            top.
          </p>
          <p>
            I set the flag once, skipped redundant updates and used{' '}
            <code>SWP_NOZORDER</code> on resize. The game stayed open.
          </p>
          <h4>Why I chose WinUI</h4>
          <p>
            I use Shruti every day as an open source alternative to Wispr Flow.
            C# and WinUI&nbsp;3 let me keep memory use low and call Win32
            directly for hotkeys, focus and text entry. A local model in
            llama.cpp cleans up each transcript.
          </p>
          <p>
            <a href={`/blog/${shrutiPost.slug}`}>
              {shrutiPost.title} <span aria-hidden="true">→</span>
            </a>
          </p>
        </>
      ),
      asideHeading: 'STACK & FACTS',
      stack: 'WinUI\u00a03, WASAPI, Silero VAD, CrispASR, OpenVINO, SQLite',
      metrics: [
        ['Inference', 'On-device transcription and editing'],
        ['English accents', 'Native, South Asian and East Asian'],
      ],
      link: {
        href: 'https://github.com/divyangchauhan/Shruti',
      },
    },
  },
  {
    id: 'mushak',
    name: 'Mushak',
    tags: ['selected', 'windows'],
    outcome: 'About 1.5\u00a0MB of RAM at idle',
    description:
      'I built a Windows utility for Logitech MX mice. Remap buttons, adjust DPI and set SmartShift for each app.',
    tech: ['Rust', 'Windows', 'HID++ 2.0'],
    storeUrl: 'https://apps.microsoft.com/detail/9N40MGPD7DGV',
    summary:
      'Logi Options+ used over a gigabyte of RAM. I split my Rust replacement into two processes.',
    caseStudy: {
      heading: 'The scroll wheel bug',
      body: (
        <>
          <p>
            When I lifted my finger off the wheel, the page sometimes scrolled
            back a few pixels. I traced it to a tiny reverse tick at the end of
            a scroll and filtered it out in the input hook.
          </p>
          <p>
            I also found that old mappings could leave a button unresponsive.
            Mushak clears them when the mouse connects.
          </p>
          <h4>Keeping memory use low</h4>
          <p>
            The tray process handles Win32 hooks, keystrokes and HID++ commands.
            Closing the separate settings process frees both system and GPU
            memory.
          </p>
        </>
      ),
      asideHeading: 'STACK & FACTS',
      stack: 'Win32, Ply, OpenGL, TOML',
      metrics: [
        ['Background process', 'Win32 tray app'],
        ['Devices', 'MX Master\u00a01–4, MX Vertical'],
        ['Distribution', 'Microsoft Store, winget, Scoop'],
      ],
      link: {
        href: 'https://github.com/divyangchauhan/Mushak',
      },
    },
  },
  {
    id: 'cooperative-ledger',
    name: 'Cooperative Ledger',
    tags: ['windows'],
    outcome: 'No hosting costs',
    description:
      'I built an offline Windows ledger for a cooperative bank. It tracks loans, savings, dues and shares.',
    tech: ['C#', '.NET 10', 'WPF', 'SQLite'],
    storeUrl: 'https://apps.microsoft.com/detail/9N0N11RTMWHM',
    summary:
      'My uncle, a retired bank manager, needed reports from old spreadsheets. The bank had no budget for a server.',
    caseStudy: {
      heading: 'Designing for zero hosting',
      body: (
        <>
          <p>
            I considered Apache Fineract and a small web app. I kept the records
            in a local SQLite file so the bank could run everything on one
            computer.
          </p>
          <p>
            My uncle could import the old Excel sheets and export reports
            without retyping records. Each policy has an effective date so a
            change in interest rates leaves historical balances intact.
          </p>
          <p>
            If the bank needs a second computer, one installation can serve the
            others over the local network or a Cloudflare Tunnel.
          </p>
        </>
      ),
      asideHeading: 'STACK & FACTS',
      stack: 'ClosedXML',
      metrics: [
        ['Hosting cost', '$0 with local SQLite'],
        ['Data exchange', 'Validated Excel import and export'],
        ['Status', 'In active use'],
      ],
      link: {
        href: 'https://github.com/divyangchauhan/cooperative-ledger',
      },
    },
  },
  {
    id: 'pramana',
    name: 'Pramana',
    tags: ['ai', 'security'],
    outcome: 'A second check for every finding',
    description:
      'My AI auditor reruns tests on a clean copy of a smart contract to verify the bugs its agents report.',
    tech: ['Python', 'Solidity', 'Foundry'],
    productLink: {
      href: 'https://github.com/divyangchauhan/Pramana',
      label: 'GitHub',
    },
    summary:
      'Can a second agent reproduce a bug without seeing how the first agent found it?',
    caseStudy: {
      heading: 'An independent check',
      body: (
        <>
          <p>
            Each claim starts a new conversation. The verifier gets the
            contract, the location and a description of the suspected bug. I
            leave out the first agent&apos;s reasoning and severity rating.
          </p>
          <p>
            I test each model on the original contracts and on patched copies. I
            count missed bugs and false alarms separately. A model that flags
            every contract would catch every bug and still fail the second test.
          </p>
        </>
      ),
      asideHeading: 'How I test the models',
      stack: 'Slither',
      metrics: [
        ['Test contracts', '9 original and 9 patched'],
        ['Known bugs', '14 across 11 categories'],
        ['Scope', 'Synthetic examples'],
      ],
    },
  },
  {
    id: 'atlas',
    name: 'Kleros Atlas',
    tags: [],
    description:
      'A service that reads court events on three blockchains and tells Kleros jurors when they need to vote.',
    tech: ['TypeScript', 'NestJS', 'PostgreSQL', 'viem'],
    productLink: { href: 'https://kleros.io', label: 'Kleros' },
    summary:
      'A juror needs to know when the court draws their name, when voting opens and how much time they have left. Each of those notifications starts with an event on a blockchain.',
    caseStudy: {
      heading: 'Adding a contract without a release',
      body: (
        <>
          <p>
            I built the event service in NestJS. It reads the list of networks
            and contracts at runtime, so we could start listening to another
            contract without redeploying the backend.
          </p>
          <p>
            I used the Node.js event emitter to pass court events to other parts
            of the app. One listener schedules a reminder when a voting window
            opens. That code works the same way whether the event came from
            Ethereum, Gnosis or Arbitrum.
          </p>
        </>
      ),
      asideHeading: 'In production',
      stack: 'TypeScript, NestJS, PostgreSQL, viem, Node.js',
      metrics: [
        ['Networks', 'Ethereum, Gnosis and Arbitrum'],
        ['Event consumers', '23+'],
        ['Active jurors', '700+'],
      ],
    },
  },
  {
    id: 'diffvouch',
    name: 'DiffVouch',
    tags: ['ai'],
    outcome: 'AI code review in your terminal',
    description:
      'Review local Git changes or pull requests, then post findings as inline comments on GitHub.',
    tech: ['Go', 'Git', 'GitHub Apps'],
    productLink: {
      href: 'https://github.com/divyangchauhan/DiffVouch',
      label: 'GitHub',
    },
    summary: 'What if a pull request changes the very rules used to review it?',
    caseStudy: {
      heading: 'The base commit decides',
      body: (
        <>
          <p>
            I made DiffVouch read the review policy from the base commit. If a
            pull request relaxes a rule, the existing rule still applies to that
            review. The new policy takes effect once the change lands.
          </p>
          <p>
            You can keep the results in your terminal or post a GitHub review.
            Before posting, DiffVouch checks both commits again so a new push
            doesn&apos;t leave comments on the wrong revision.
          </p>
        </>
      ),
      asideHeading: 'Review options',
      metrics: [
        ['Scope', 'Local, staged, branch or PR diffs'],
        ['Output', 'Terminal, JSON or GitHub review'],
        ['GitHub verdict', 'Comment only'],
      ],
    },
  },
  {
    id: 'tarpan',
    name: 'Tarpan',
    tags: ['ai'],
    outcome: 'One certificate, multiple letters',
    description:
      'Claude reads the death certificate. Families check the details once and draft letters for banks, insurers and public agencies.',
    tech: ['NestJS', 'Python', 'AWS Lambda', 'SQS'],
    productLink: {
      href: 'https://github.com/divyangchauhan/Tarpan',
      label: 'GitHub',
    },
    summary:
      'A bank and an insurer need different letters. I wanted families to check the same details just once.',
    caseStudy: {
      heading: 'Two queues, one worker',
      body: (
        <>
          <p>
            The browser uploads the certificate to S3. A Python worker takes the
            job off the first queue and asks Claude for the details. It checks
            for a name, date and place of death before the family reviews them.
          </p>
          <p>
            The second queue handles the letters. Both jobs use the same PDF and
            image libraries, so I packaged them in one Lambda image. The family
            chooses the recipients and downloads the letters to send.
          </p>
        </>
      ),
      asideHeading: 'Document processing',
      stack: 'React, PostgreSQL, Pydantic, WeasyPrint',
      metrics: [
        ['Coverage', '15 templates for 16 institution types'],
        ['Output', 'PDF letters'],
      ],
    },
  },
  {
    id: 'tigress',
    name: 'Tigress',
    tags: ['selected', 'security'],
    outcome: '75% less time per scan',
    description:
      'I changed how our vulnerability scanner splits work across servers so idle workers can share the load.',
    tech: ['Python', 'Django', 'Celery', 'MySQL'],
    productLink: { href: 'https://www.nstcyber.ai', label: 'NST Cyber' },
    summary: 'A scan could tie up one server while the others sat idle.',
    caseStudy: {
      heading: 'Splitting a scan',
      body: (
        <>
          <p>
            Another engineer and I found that the API handed a whole chain of
            Celery tasks to one server. Once it picked up a scan, every task in
            that scan ran on the same machine.
          </p>
          <p>
            I changed the dispatch logic in the Django API so available workers
            could pick up individual tasks within a scan. That let us use the
            capacity we already had and reduced the memory each server needed.
          </p>
        </>
      ),
      asideHeading: 'Ownership & impact',
      stack: 'Django REST Framework',
      metrics: [
        ['Scan time', 'Down 75%'],
        ['Database size', 'Over 10 million records'],
        ['My role', 'API, database design and deployment'],
      ],
    },
  },
  {
    id: 'jobsieve',
    name: 'JobSieve',
    tags: [],
    description:
      'A job inbox that combines listings across job boards, ranks them against your preferences and tracks applications.',
    tech: ['Next.js', 'TypeScript', 'PostgreSQL', 'Clerk'],
    productLink: {
      href: 'https://github.com/divyangchauhan/jobsieve',
      label: 'GitHub',
    },
    summary:
      'If I mark a job as applied, I do not want to see it as a new opening tomorrow just because a second job board picked it up.',
    caseStudy: {
      heading: 'What a refresh should leave alone',
      body: (
        <>
          <p>
            I keep the job catalogue shared. The importer checks the source,
            company and title for duplicates. When it sees a listing again, it
            preserves the date we first saw it and each person&apos;s
            application status.
          </p>
          <p>
            PostgreSQL scores the listings against the current user&apos;s
            preferences when they open their inbox. If one person filters out a
            role, it still appears for someone else. The web app only fetches
            the page of results it needs.
          </p>
        </>
      ),
      asideHeading: 'Job inbox',
      stack: 'Next.js, TypeScript, Neon Postgres, Clerk',
      metrics: [
        ['Shared', 'Listings and first-seen dates'],
        ['Per account', 'Preferences, applications and alerts'],
        ['Alert window', '1 to 24 hours after posting'],
      ],
    },
  },
]

// Selected is the default. Topic filters show matching projects.
export const filters = [
  { key: 'selected', label: 'Selected' },
  { key: 'security', label: 'Security' },
  { key: 'ai', label: 'AI' },
  { key: 'windows', label: 'Desktop' },
  { key: 'all', label: 'All' },
]
