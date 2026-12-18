// Featured projects, with current work first. `tags` drive
// the filter chips; `caseStudy` is what the "Read case study" toggle reveals.
export const projects = [
  {
    id: 'shruti',
    name: 'Shruti',
    tags: ['ai', 'platform', 'shipped'],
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
    tags: ['platform', 'shipped'],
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
    tags: ['platform', 'shipped'],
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
    id: 'assure',
    name: 'Assure',
    tags: ['security', 'platform', 'distributed', 'shipped'],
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
]

// Filter chips, in handoff order. `all` matches everything.
export const filters = [
  { key: 'all', label: 'All' },
  { key: 'ai', label: 'Applied AI' },
  { key: 'distributed', label: 'Distributed' },
  { key: 'security', label: 'Security' },
  { key: 'shipped', label: 'Shipped' },
  { key: 'platform', label: 'Platform' },
]
