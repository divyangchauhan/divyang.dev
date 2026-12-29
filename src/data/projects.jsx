// Selected products appear first. `tags` drive
// the filter chips; `caseStudy` is what the "Read case study" toggle reveals.
export const projects = [
  {
    id: 'assure',
    name: 'Assure',
    tags: ['selected', 'security'],
    description:
      'Built at NST Cyber (2021–2024): a multi-tenant vulnerability triage and attack-surface platform rebuilt off OutSystems.',
    tech: ['TypeScript', 'NestJS', 'AWS', 'Terraform'],
    productLink: {
      href: 'https://www.nstcyber.ai/nst-platform',
      label: 'View NST Platform',
    },
    summary:
      'During my 2021–2024 run at NST Cyber, I went from founding backend engineer to leading a team of 9. We were running on OutSystems (~$200K/year), which was expensive, but the real trigger was technical: OutSystems couldn’t support the multi-tenancy and white-labeling we needed for multinational banks and cybersecurity resellers.',
    caseStudy: {
      heading: 'MULTI-TENANCY & DATA RESIDENCY',
      body: (
        <>
          <p>
            I led the rebuild onto TypeScript, NestJS, serverless AWS, and
            MongoDB — authoring roughly 70% of the backend and owning the
            database design and Terraform infrastructure. The hardest part was
            getting three-tier multi-tenancy (supertenant → tenant → project)
            and data residency right: storage-level isolation per tenant,
            runtime white-labeling from one frontend deployment, and CASL.js
            RBAC/ABAC policies scoped tightly enough that nothing could leak
            across customers.
          </p>
          <p>
            On the data side, a Kafka-triggered Lambda pipeline turned raw
            security scans into vulnerability datasets, exploit intelligence,
            and asset inventories. Moving infrastructure to Terraform cut
            deployments from ~2 hours to 10–15 minutes, and Cypress E2E suites
            brought full regressions from hours to under 30 minutes.
          </p>
        </>
      ),
      asideHeading: 'OWNERSHIP & IMPACT',
      stack:
        'TypeScript · NestJS · AWS Lambda · MongoDB · CASL.js · Kafka · Cognito · Angular · Terraform · Cypress',
      metrics: [
        ['Role', 'Founding BE → Team Lead (9 people)'],
        ['Backend authored', '~70%'],
        ['OutSystems cost removed', '~$200K / year'],
        ['Deployments', '~2 hours → 10–15 minutes'],
      ],
    },
  },
  {
    id: 'shruti',
    name: 'Shruti',
    tags: ['selected', 'ai', 'windows'],
    description:
      'A local Windows dictation app with on-device transcription, LLM cleanup, and accent-aware models.',
    tech: ['C#', '.NET 8', 'whisper.cpp', 'llama.cpp'],
    storeUrl: 'https://apps.microsoft.com/detail/9N39R62TTCPS',
    summary:
      'I liked Wispr Flow a lot — unlike Windows Voice Access, it doesn’t just dump raw speech-to-text, it actually cleans up and formats what you say. I didn’t want a subscription for something open-weight models can run locally, so I built an open-source replacement I daily-drive myself.',
    caseStudy: {
      heading: 'NATIVE STACK & REAL-WORLD BUGS',
      body: (
        <>
          <p>
            I wrote it in C# and WinUI 3 instead of Electron or Tauri to keep
            memory low, get a native Windows feel, and talk directly to Win32
            for global hotkeys, focus tracking, and text insertion into
            third-party apps. Transcription runs locally across whisper.cpp,
            OpenVINO, and CrispASR so you can pick models that actually work for
            your accent — native English, South Asian, or East Asian — followed
            by a local llama.cpp pass that fixes punctuation and sentence
            structure.
          </p>
          <p>
            The nastiest bug I hit wasn&rsquo;t AI — it was Horizon Zero Dawn.
            While Shruti sat in the background, its floating mic pill ran a 960
            ms timer calling SetWindowPos(HWND_TOPMOST), which kept pulling the
            pill over fullscreen games and minimizing them. Setting topmost once
            on show, skipping no-op bounds updates, and passing SWP_NOZORDER on
            resize fixed it.
          </p>
        </>
      ),
      asideHeading: 'STACK & FACTS',
      stack:
        'C# / .NET 8 · WinUI 3 · WASAPI · Silero VAD · whisper.cpp · CrispASR · llama.cpp · OpenVINO · SQLite',
      metrics: [
        ['Inference', 'Local ASR + local LLM cleanup'],
        ['Models', 'Accent-aware (native, South Asian, East Asian)'],
      ],
      link: {
        href: 'https://github.com/divyangchauhan/Shruti',
        label: '→ github.com/divyangchauhan/Shruti',
      },
    },
  },
  {
    id: 'mushak',
    name: 'Mushak',
    tags: ['selected', 'windows'],
    description:
      'A ~1.5 MB Rust utility for Logitech MX mice — button remapping, SmartShift, DPI, and per-app profiles without Logi Options+.',
    tech: ['Rust', 'Windows', 'HID++ 2.0'],
    storeUrl: 'https://apps.microsoft.com/detail/9N40MGPD7DGV',
    summary:
      'Logi Options+ eats over 1 GB of RAM just to configure a mouse. I wanted the same core controls in a few megabytes, so I wrote my own HID++ 2.0 utility in Rust instead of C# specifically to keep the footprint tiny.',
    caseStudy: {
      heading: 'TWO PROCESSES & THE SCROLL-WHEEL BUG',
      body: (
        <>
          <p>
            The resident tray daemon handles Win32 hooks, keystroke injection,
            and raw HID++ 2.0 calls in about 1.5 MB of idle RAM. The settings UI
            (ply-engine / OpenGL) runs as a separate process, so closing the
            window actually frees its GUI and GPU memory. It supports the MX
            Master lineup (original through MX Master 4, plus MX Vertical) — not
            full Options+ parity yet, but the hardware features work.
          </p>
          <p>
            The most annoying real-world bug was the scroll wheel. Stopping a
            scroll would trigger a tiny reverse tick from normal hand movement
            or lifting a finger off the wheel, causing constant scroll-backs.
            Filtering out those micro-recoil ticks in the hook pipeline fixed
            it. On connect, Mushak also resets leftover button diverts from
            other software so unused buttons don&rsquo;t stay dead.
          </p>
        </>
      ),
      asideHeading: 'STACK & FACTS',
      stack: 'Rust · Win32 · HID++ 2.0 · Ply / OpenGL · TOML',
      metrics: [
        ['Idle RAM', '~1.5 MB (resident daemon)'],
        ['Devices', 'MX Master 1–4 · MX Vertical'],
        ['Distribution', 'Microsoft Store · winget · Scoop'],
      ],
      link: {
        href: 'https://github.com/divyangchauhan/Mushak',
        label: '→ github.com/divyangchauhan/Mushak',
      },
    },
  },
  {
    id: 'cooperative-ledger',
    name: 'Cooperative Ledger',
    tags: ['windows'],
    description:
      'An offline Windows ledger for a small cooperative bank — membership dues, loans, savings, shares, and Excel migration.',
    tech: ['C#', '.NET 10', 'WPF', 'SQLite'],
    storeUrl: 'https://apps.microsoft.com/detail/9N0N11RTMWHM',
    summary:
      'I built this for my uncle, a retired bank manager helping run a small cooperative bank. Their records lived in messy, stale Excel sheets, and he originally just asked me to generate reports from them. I offered to build a proper ledger instead.',
    caseStudy: {
      heading: 'DESIGNING FOR ZERO HOSTING',
      body: (
        <>
          <p>
            My first instinct was open-source Apache Fineract (and its forks),
            or a simple web app. Both hit the same wall: they needed paid
            hosting the society couldn&rsquo;t afford. Designing around that
            constraint was the hardest part — turning what would normally be a
            web app into an offline-first Windows desktop app backed by local
            SQLite, with Excel import/export so my uncle could bring in existing
            sheets without re-entering everything.
          </p>
          <p>
            It&rsquo;s in active use by him today, covering membership dues,
            loans, member savings (with interest), and cooperative shares, with
            dated policies so historical balances stay intact. If they ever need
            multiple machines without paying for cloud hosting, one install can
            act as a local server over LAN IP or a Cloudflare Tunnel.
          </p>
        </>
      ),
      asideHeading: 'STACK & FACTS',
      stack: 'C# / .NET 10 · WPF · SQLite · ClosedXML',
      metrics: [
        ['Hosting cost', '$0 (offline-first SQLite)'],
        ['Data exchange', 'Validated Excel import / export'],
        ['Status', 'In active use'],
      ],
      link: {
        href: 'https://github.com/divyangchauhan/cooperative-ledger',
        label: '→ github.com/divyangchauhan/cooperative-ledger',
      },
    },
  },
  {
    id: 'pramana',
    name: 'Pramana',
    tags: ['ai', 'security'],
    description:
      'An AI auditor for smart contracts. It reruns tests on a clean copy of the code to check the findings its agents report.',
    tech: ['Python', 'Solidity', 'Foundry'],
    productLink: {
      href: 'https://github.com/divyangchauhan/Pramana',
      label: 'GitHub',
    },
    summary:
      "If I show a second reviewer the first reviewer's entire argument, how independent is that second opinion? I wanted to measure what the verifier could confirm on its own.",
    caseStudy: {
      heading: 'What the second agent gets to see',
      body: (
        <>
          <p>
            I start a new conversation for each claim. The verifier gets the
            contract, the location and a description of what might be wrong. It
            never sees the first agent&apos;s reasoning or severity rating. The
            code that builds the message list keeps those fields out.
          </p>
          <p>
            I paired each test contract with a patched copy. That gives me two
            questions to ask when I change a model. How many known bugs did it
            catch? How often did it flag the fixed version? I keep those results
            separate so a higher score on the first question can&apos;t hide a
            regression on the second.
          </p>
        </>
      ),
      asideHeading: 'The evaluation set',
      stack: 'Python · Solidity · Foundry · Slither',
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
      stack: 'TypeScript · NestJS · PostgreSQL · viem · Node.js',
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
    description:
      'A command-line tool that reviews local Git changes and pull requests. You can publish its findings as inline GitHub comments.',
    tech: ['Go', 'Git', 'GitHub Apps'],
    productLink: {
      href: 'https://github.com/divyangchauhan/DiffVouch',
      label: 'GitHub',
    },
    summary:
      'A pull request can change the review rules in the same patch it asks you to review. Which version of those rules should the reviewer use?',
    caseStudy: {
      heading: 'Reviewing a change to the rules',
      body: (
        <>
          <p>
            I made DiffVouch read the review policy from the base commit. If a
            pull request relaxes a rule, the existing rule still applies to that
            review. The new policy takes effect once the change lands.
          </p>
          <p>
            Publishing is a separate decision. You can read the results in your
            terminal or opt in to posting a GitHub review. Before posting,
            DiffVouch checks both ends of the pull request again so a new push
            doesn&apos;t leave comments on the wrong revision.
          </p>
        </>
      ),
      asideHeading: 'Review options',
      stack: 'Go · Git · GitHub Apps',
      metrics: [
        ['Scope', 'Working tree, staged changes, branch or pull request'],
        ['Output', 'Terminal, JSON or GitHub review'],
        ['GitHub verdict', 'Comment only'],
      ],
    },
  },
  {
    id: 'tarpan',
    name: 'Tarpan',
    tags: ['ai'],
    description:
      'Tarpan reads a death certificate and prepares letters that families can download and send to banks, insurers and public agencies.',
    tech: ['NestJS', 'Python', 'AWS Lambda', 'SQS'],
    productLink: {
      href: 'https://github.com/divyangchauhan/Tarpan',
      label: 'GitHub',
    },
    summary:
      'A bank and an insurer need different letters, but both ask for the same details about the person who died. I wanted the family to be able to check those details once.',
    caseStudy: {
      heading: 'Two queues, one worker',
      body: (
        <>
          <p>
            The browser uploads the certificate to S3. The API queues a job for
            a Python worker that asks Claude to extract the details. The worker
            checks that the name, date and place of death are present and
            returns the fields for the family to review.
          </p>
          <p>
            Once the family chooses the institutions, a second queue handles the
            letters. Both jobs need the same image and PDF libraries, so I
            packaged them in one Lambda image. The family downloads the PDFs and
            decides when to send them.
          </p>
        </>
      ),
      asideHeading: 'Document processing',
      stack:
        'React · NestJS · PostgreSQL · Python · Pydantic · WeasyPrint · AWS',
      metrics: [
        ['Institution types', '16'],
        ['Templates', '15, with one shared by two types'],
        ['Output', 'PDF letters'],
      ],
    },
  },
  {
    id: 'tigress',
    name: 'Tigress',
    tags: ['selected', 'security'],
    description:
      'The backend for a vulnerability scanner. I changed how it distributed work across servers and cut scan time by 75%.',
    tech: ['Python', 'Django', 'Celery', 'MySQL'],
    productLink: { href: 'https://www.nstcyber.ai', label: 'NST Cyber' },
    summary:
      'We had spare workers, but a single scan could still keep one server busy while the others sat idle.',
    caseStudy: {
      heading: 'Why one worker got the whole scan',
      body: (
        <>
          <p>
            Another engineer and I traced the problem to the way the API handed
            work to Celery. Once one server picked up a scan, the way we chained
            the tasks kept the rest of that scan on the same machine.
          </p>
          <p>
            I changed the dispatch logic in the Django API so available workers
            could pick up individual tasks within a scan. That let us use the
            capacity we already had and reduced the memory each server needed.
          </p>
        </>
      ),
      asideHeading: 'My part of Tigress',
      stack: 'Python · Django REST Framework · Celery · MySQL',
      metrics: [
        ['Responsibilities', 'Backend API, database design and deployment'],
        ['Database size', 'Over 10 million records'],
        ['Scan time', 'Down 75%'],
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
      stack: 'Next.js · TypeScript · Neon Postgres · Clerk',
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
]
