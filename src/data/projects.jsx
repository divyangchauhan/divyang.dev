// Featured projects, with current work first. `tags` drive
// the filter chips; `caseStudy` is what the "Read case study" toggle reveals.
export const projects = [
  {
    id: 'shruti',
    name: 'Shruti',
    tags: ['ai', 'platform', 'shipped'],
    description:
      'A Windows dictation app with local transcription, optional on-device AI cleanup, and insertion into the active app.',
    tech: ['C#', '.NET 8', 'whisper.cpp'],
    storeUrl: 'https://apps.microsoft.com/detail/9N39R62TTCPS',
    summary:
      'Windows-native dictation that runs entirely on the machine. A global hotkey captures microphone audio, a bundled whisper.cpp build transcribes it with no network call, and the text lands in whichever window was focused before recording started. That last step is the hard one: inserting text reliably into arbitrary third-party applications, each with its own idea of how input arrives.',
    caseStudy: {
      heading: 'TEXT INSERTION',
      body: (
        <>
          <p>
            Shruti records which window held focus before recording began, then
            picks an insertion strategy for that target: simulated keystrokes
            where they work, clipboard paste where they don&rsquo;t, and
            different key combinations for terminals than for editors. Modifier
            keys are cleared first, because the hotkey could overlap a Windows
            shortcut and could swallow the input.
          </p>
          <p>
            The workflow now includes preview-before-insert and copy-only modes,
            searchable local history, a personal dictionary, and spoken
            snippets. Optional AI cleanup also runs on the device; models are
            downloaded and verified locally before use.
          </p>
        </>
      ),
      asideHeading: 'STACK & SCALE',
      stack: 'C# / .NET 8 · WinUI 3 · WASAPI · whisper.cpp · OpenVINO · SQLite',
      metrics: [
        ['Inference', 'Local transcription + optional cleanup'],
        ['Modes', 'Auto-insert · preview · copy-only'],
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
      'A Windows utility for Logitech HID++ mice, with capability-aware controls, per-app profiles, and button remapping.',
    tech: ['Rust', 'Windows'],
    storeUrl: 'https://apps.microsoft.com/detail/9N40MGPD7DGV',
    summary:
      'A lightweight Windows utility for Logitech HID++ mice. Remaps buttons, controls SmartShift and DPI, and switches profiles with the active application. Written in Rust, with a system-tray process that keeps running and a native settings window that opens only when needed. Available on Microsoft Store, winget, and Scoop.',
    caseStudy: {
      heading: 'RESIDENT PROCESS & DEVICE CONTROL',
      body: (
        <>
          <p>
            The always-on process runs a Win32 message pump with separate
            workers for mouse hooks, keystroke injection, and HID++ device
            control. The settings window runs in a separate process, so its GUI
            and GPU resources are released when the window closes. Settings are
            shared through a TOML file, and the resident process publishes
            device status for the window to read.
          </p>
          <p>
            Mushak discovers the connected mouse and exposes controls based on
            its reported capabilities. Support has expanded beyond the MX Master
            2S to more MX models and connection types; physical validation of
            the added paths is still pending. Thumb-button gestures use diverted
            raw mouse motion to distinguish taps from directional swipes. On
            connection, unused button diverts are restored to native reporting
            so settings left behind by other software do not disable those
            buttons.
          </p>
        </>
      ),
      asideHeading: 'STACK & DEVICE',
      stack: 'Rust · Win32 · HID++ 2.0 · Ply / OpenGL · TOML',
      metrics: [
        ['Devices', 'Logitech HID++ 2.0'],
        ['Controls', 'Device-reported capabilities'],
        ['Platform', 'Windows 10 / 11 · x64'],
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
      'An offline Windows ledger for cooperative banks, covering membership dues, loans, and member savings.',
    tech: ['C#', '.NET 10', 'WPF', 'SQLite'],
    storeUrl: 'https://apps.microsoft.com/detail/9N0N11RTMWHM',
    summary:
      'Built for staff working on one computer, with separate records for membership fees, loan debt, and member savings. Dated policies preserve historical calculations, and posting the same charge twice returns the existing entry.',
    caseStudy: {
      heading: 'HOW IT WORKS',
      body: (
        <>
          <p>
            Financial rules live outside the WPF interface. Monthly loan
            interest uses daily closing principal; receipts pay interest before
            principal. Savings deposits fulfill the oldest unpaid contribution
            first. Savings interest remains disabled pending approved rules.
          </p>
          <p>
            Excel imports preview records and balances, skip exact matches, and
            block conflicts before changing the ledger. SQLite backups support
            recovery, and restores validate financial history against recorded
            policies before replacing live data.
          </p>
        </>
      ),
      asideHeading: 'STACK & WORKFLOW',
      metrics: [
        ['Storage', 'Local SQLite'],
        ['Interface', 'Windows · WPF'],
        ['Exchange', 'Excel import / export'],
        ['Recovery', 'Validated backups'],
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
      'Built at NST Cyber: a multi-tenant platform for vulnerability triage and external attack-surface management.',
    tech: ['TypeScript', 'NestJS', 'AWS', 'Terraform'],
    productLink: {
      href: 'https://www.nstcyber.ai/nst-platform',
      label: 'View NST Platform',
    },
    summary:
      'During my 2021–2024 tenure at NST Cyber, I progressed from founding backend engineer to leading a cross-functional team of 9. I led the development of Assure v2 for multinational-bank customers and cybersecurity resellers, authored roughly 70% of its backend, and owned its database design and Terraform infrastructure.',
    caseStudy: {
      heading: 'REBUILDING FOR MULTI-TENANCY',
      body: (
        <>
          <p>
            I led the migration from OutSystems to TypeScript and serverless
            AWS, removing roughly $200K in annual platform costs. The new
            architecture supported three levels of tenancy, storage-level data
            isolation, and runtime white-labeling from a single deployed
            frontend.
          </p>
          <p>
            CASL.js policies combined role-based and attribute-based access
            control, scoped by supertenant, tenant, and project. A
            Kafka-triggered Lambda pipeline transformed raw security scan data
            into vulnerability datasets, exploit intelligence, and exposed asset
            inventory.
          </p>
          <p>
            Terraform brought deployments down from about two hours to 10–15
            minutes. Cypress end-to-end tests reduced full regression checks
            from hours to under 30 minutes.
          </p>
        </>
      ),
      asideHeading: 'OWNERSHIP & IMPACT',
      stack:
        'NestJS · AWS Lambda · MongoDB · CASL.js · Kafka · Cognito · Angular · Terraform · Cypress',
      metrics: [
        ['Built at', 'NST Cyber · 2021–2024'],
        ['Team led', '9 people'],
        ['Backend authored', '~70%'],
        ['Platform costs removed', '~$200K / year'],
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
