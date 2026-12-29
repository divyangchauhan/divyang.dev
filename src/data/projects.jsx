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
      'Each bank needed its own data storage. Each reseller wanted its own branding. I led a team of 9 at NST Cyber to rebuild Assure around both requirements.',
    caseStudy: {
      heading: 'How we separated bank data',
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
        'TypeScript, NestJS, AWS Lambda, MongoDB, CASL.js, Kafka, Cognito, Angular, Terraform, Cypress',
      metrics: [
        ['My role', 'Founding engineer to team lead'],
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
      heading: 'Native stack & real-world bugs',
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
        'C#, .NET 8, WinUI 3, WASAPI, Silero VAD, whisper.cpp, CrispASR, llama.cpp, OpenVINO, SQLite',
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
      stack: 'Rust, Win32, HID++ 2.0, Ply, OpenGL, TOML',
      metrics: [
        ['Idle RAM', 'About 1.5 MB'],
        ['Devices', 'MX Master 1–4, MX Vertical'],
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
    description:
      'An offline Windows ledger for a cooperative bank. It tracks dues, loans, savings and shares, and imports existing Excel records.',
    tech: ['C#', '.NET 10', 'WPF', 'SQLite'],
    storeUrl: 'https://apps.microsoft.com/detail/9N0N11RTMWHM',
    summary:
      'My uncle, a retired bank manager, asked me for help making reports from old spreadsheets. He now uses this ledger to run the books without a hosting bill.',
    caseStudy: {
      heading: 'Designing for zero hosting',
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
      stack: 'C#, .NET 10, WPF, SQLite, ClosedXML',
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
    description:
      'An AI auditor for smart contracts. It reruns tests on a clean copy of the code to check the findings its agents report.',
    tech: ['Python', 'Solidity', 'Foundry'],
    productLink: {
      href: 'https://github.com/divyangchauhan/Pramana',
      label: 'GitHub',
    },
    summary:
      'I wanted to know if a second agent could confirm a bug without seeing how the first agent found it.',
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
      asideHeading: 'The evaluation set',
      stack: 'Python, Solidity, Foundry, Slither',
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
      stack: 'Go, Git, GitHub Apps',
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
      'Turns a death certificate into letters for banks, insurers and public agencies. Families review each letter before sending it.',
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
      stack: 'React, NestJS, PostgreSQL, Python, Pydantic, WeasyPrint, AWS',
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
      heading: 'Sharing a scan across servers',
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
      stack: 'Python, Django REST Framework, Celery, MySQL',
      metrics: [
        ['Scan time', 'Down 75%'],
        ['Database size', 'Over 10 million records'],
        ['Responsibilities', 'Backend API, database design and deployment'],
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
]
