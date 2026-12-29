// Selected products appear first. `tags` drive
// the filter chips; `caseStudy` is what the "Read case study" toggle reveals.
export const projects = [
  {
    id: 'assure',
    name: 'Assure',
    tags: ['selected', 'security'],
    description:
      'I led the backend rebuild of a security platform that banks use to triage vulnerabilities. We replaced OutSystems and saved about $200,000 a year.',
    tech: ['TypeScript', 'NestJS', 'AWS', 'Terraform'],
    productLink: {
      href: 'https://www.nstcyber.ai/nst-platform',
      label: 'NST Platform',
    },
    summary:
      'At NST Cyber, I went from founding backend engineer to leading a team of 9. We rebuilt Assure because OutSystems could not give each bank its own data storage and each reseller its own branding.',
    caseStudy: {
      heading: 'MULTI-TENANCY & DATA RESIDENCY',
      body: (
        <>
          <p>
            I wrote about 70% of the backend in TypeScript and NestJS on AWS. I
            designed the MongoDB schema and managed the infrastructure with
            Terraform.
          </p>
          <p>
            We separated data by tenant and checked permissions at the
            supertenant, tenant and project levels with CASL.js. One frontend
            deployment could serve every reseller under its own brand.
          </p>
          <p>
            Kafka triggered Lambda functions that turned raw scans into
            vulnerability reports and asset inventories. With Terraform,
            deployments took 10 to 15 minutes. The Cypress regression suite took
            less than half an hour.
          </p>
        </>
      ),
      asideHeading: 'OWNERSHIP & IMPACT',
      stack:
        'TypeScript · NestJS · AWS Lambda · MongoDB · CASL.js · Kafka · Cognito · Angular · Terraform · Cypress',
      metrics: [
        ['Role', 'Founding engineer to team lead'],
        ['Backend authored', '~70%'],
        ['OutSystems cost removed', 'About $200,000 a year'],
        ['Deployments', 'About 2 hours to 10–15 minutes'],
      ],
    },
  },
  {
    id: 'shruti',
    name: 'Shruti',
    tags: ['selected', 'ai', 'windows'],
    description:
      'A Windows dictation app that transcribes speech and fixes punctuation on your computer. You can pick a model for your accent.',
    tech: ['C#', '.NET 8', 'whisper.cpp', 'llama.cpp'],
    storeUrl: 'https://apps.microsoft.com/detail/9N39R62TTCPS',
    summary:
      'I liked how Wispr Flow cleaned up my dictation. I wanted that without a subscription, so I built an open source version that runs locally. I use it every day.',
    caseStudy: {
      heading: 'NATIVE STACK & REAL-WORLD BUGS',
      body: (
        <>
          <p>
            I chose C# and WinUI 3 to keep memory use down and call Win32
            directly for hotkeys, focus tracking and text entry. Shruti uses
            whisper.cpp, OpenVINO and CrispASR for transcription. A local model
            running in llama.cpp cleans up the text.
          </p>
          <p>
            My strangest bug showed up in Horizon Zero Dawn. The game kept
            minimizing while Shruti sat in the background.
          </p>
          <p>
            Every 960 milliseconds the microphone indicator called SetWindowPos
            to stay on top. I changed it to set that flag once, skip redundant
            updates and use SWP_NOZORDER when resizing. The game stayed open.
          </p>
        </>
      ),
      asideHeading: 'STACK & FACTS',
      stack:
        'C# / .NET 8 · WinUI 3 · WASAPI · Silero VAD · whisper.cpp · CrispASR · llama.cpp · OpenVINO · SQLite',
      metrics: [
        ['Inference', 'On-device transcription and editing'],
        ['Models', 'Native, South Asian and East Asian English'],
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
    description:
      'A Windows utility for Logitech MX mice. Remap buttons, adjust DPI and configure SmartShift with per-app profiles.',
    tech: ['Rust', 'Windows', 'HID++ 2.0'],
    storeUrl: 'https://apps.microsoft.com/detail/9N40MGPD7DGV',
    summary:
      'Logi Options+ used over a gigabyte of RAM to configure my mouse. I wrote a Rust utility that uses about 1.5 MB when idle.',
    caseStudy: {
      heading: 'The scroll wheel bug',
      body: (
        <>
          <p>
            The tray process handles Win32 hooks, keystrokes and HID++ commands.
            The settings window runs in a separate process so closing it frees
            both system and GPU memory.
          </p>
          <p>
            When I lifted my finger off the wheel, the page sometimes scrolled
            back a few pixels. I traced it to a tiny reverse tick at the end of
            a scroll and filtered it out in the input hook.
          </p>
          <p>
            Mushak also clears old button mappings when a mouse connects.
            Otherwise a mapping left behind by another app can leave a button
            unresponsive.
          </p>
        </>
      ),
      asideHeading: 'STACK & FACTS',
      stack: 'Rust · Win32 · HID++ 2.0 · Ply / OpenGL · TOML',
      metrics: [
        ['Idle RAM', 'About 1.5 MB'],
        ['Devices', 'MX Master 1–4 · MX Vertical'],
        ['Distribution', 'Microsoft Store · winget · Scoop'],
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
    description:
      'An offline Windows ledger for a cooperative bank. It tracks dues, loans, savings and shares, and imports existing Excel records.',
    tech: ['C#', '.NET 10', 'WPF', 'SQLite'],
    storeUrl: 'https://apps.microsoft.com/detail/9N0N11RTMWHM',
    summary:
      'My uncle, a retired bank manager, asked me for help making reports from old spreadsheets. He now uses this ledger to run the books without a hosting bill.',
    caseStudy: {
      heading: 'DESIGNING FOR ZERO HOSTING',
      body: (
        <>
          <p>
            I considered Apache Fineract and a small web app. The cooperative
            could not afford to keep a server running, so I built a Windows app
            that stores everything in a local SQLite file.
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
      stack: 'C# / .NET 10 · WPF · SQLite · ClosedXML',
      metrics: [
        ['Hosting cost', '$0 with local SQLite'],
        ['Data exchange', 'Validated Excel import / export'],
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
      'A command-line AI reviewer for local Git changes and pull requests. You can post the findings as inline GitHub comments.',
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
      'Tarpan uses Claude to read a death certificate, then fills in letters for families to send to banks, insurers and public agencies.',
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
