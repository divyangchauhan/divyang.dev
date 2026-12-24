export const projects = [
  {
    id: 'assure',
    name: 'Assure',
    tags: ['security', 'ai'],
    description:
      'Bank security teams use Assure to triage vulnerabilities. Rules flag potential threat groups and AI explains each match.',
    tech: ['TypeScript', 'NestJS', 'AWS', 'Terraform'],
    productLink: {
      href: 'https://www.nstcyber.ai/nst-platform',
      label: 'View NST Platform',
    },
    summary:
      "I built the first version of Assure with a small team at NST Cyber. We brought five enterprise customers on board, but OutSystems couldn't give us the control we needed over where each bank stored its data.",
    caseStudy: {
      heading: 'What the model explains',
      body: (
        <>
          <p>
            I led a team of nine on the second version. I gave banks the option
            of a dedicated database in a specific country or a shared database
            with separate access rules. I also wrote the checks that limit each
            analyst to their assigned projects.
          </p>
          <p>
            For threat attribution, I used a set of rules to match exposed
            systems and their vulnerabilities to known threat groups. Once those
            rules found a match, I called the OpenAI API to have a language
            model explain the match to the analyst.
          </p>
        </>
      ),
      asideHeading: 'The second release',
      stack:
        'TypeScript · NestJS · AWS Lambda · MongoDB · CASL.js · Kafka · Cognito · Angular · Terraform · Cypress',
      metrics: [
        ['Role', 'Team lead'],
        ['Backend code I wrote', 'About 70%'],
        ['OutSystems fees saved', 'About $200,000 a year'],
        ['Deployment time', '10 to 15 minutes, down from 2 hours'],
      ],
    },
  },
  {
    id: 'shruti',
    name: 'Shruti',
    tags: ['ai', 'desktop'],
    description:
      'A Windows dictation app that transcribes speech and cleans up sentences without sending audio off your PC.',
    tech: ['C#', '.NET 8', 'whisper.cpp', 'llama.cpp'],
    storeUrl: 'https://apps.microsoft.com/detail/9N39R62TTCPS',
    summary:
      'I liked how Wispr Flow turned my rambling into sentences. I wanted the same thing without a subscription, so I built Shruti. I use it every day.',
    caseStudy: {
      heading: 'Why my game kept minimizing',
      body: (
        <>
          <p>
            I wrote Shruti in C# and WinUI 3. It remembers which window you were
            typing in when you pressed the hotkey. You can choose a speech model
            that suits your accent and let a local language model fix the
            punctuation before Shruti inserts the text.
          </p>
          <p>
            Then Horizon Zero Dawn started minimizing while I played. I traced
            it to the little microphone icon. Every 960 milliseconds, a timer
            told Windows to put the icon on top of everything, including my
            game. I changed the code to do that once when the icon appears and
            leave the window order alone when it resizes.
          </p>
        </>
      ),
      asideHeading: 'On the device',
      stack:
        'C# · .NET 8 · WinUI 3 · WASAPI · Silero VAD · whisper.cpp · CrispASR · llama.cpp · OpenVINO · SQLite',
      metrics: [
        ['Transcription', 'Local speech recognition'],
        ['Text cleanup', 'Optional, runs locally'],
        ['English accents', 'Native, South Asian and East Asian'],
      ],
      link: {
        href: 'https://github.com/divyangchauhan/Shruti',
        label: 'github.com/divyangchauhan/Shruti',
      },
    },
  },
  {
    id: 'mushak',
    name: 'Mushak',
    tags: ['desktop'],
    description:
      'A Windows utility for Logitech MX mice that remaps buttons, adjusts pointer speed and switches profiles by app.',
    tech: ['Rust', 'Windows', 'HID++ 2.0'],
    storeUrl: 'https://apps.microsoft.com/detail/9N40MGPD7DGV',
    summary:
      'On my PC, Logi Options+ used over a gigabyte of RAM to configure a mouse. I wanted to see how little memory I could get away with in Rust.',
    caseStudy: {
      heading: 'What stays in memory',
      body: (
        <>
          <p>
            I split Mushak into two processes. Close the settings window and
            Windows frees the memory it used to draw the controls. The tray
            process stays around to handle button presses and talk to the mouse
            over HID++ 2.0. It uses about 1.5 MB of RAM at idle.
          </p>
          <p>
            The scroll wheel gave me the most trouble. I&apos;d scroll down a
            page, lift my finger and watch the page jump back up a line. That
            tiny movement registered as a tick in reverse. I added a filter that
            catches those ticks before they reach the app.
          </p>
        </>
      ),
      asideHeading: 'Device support',
      stack: 'Rust · Win32 · HID++ 2.0 · Ply · OpenGL · TOML',
      metrics: [
        ['Idle RAM', 'About 1.5 MB for the tray process'],
        ['Devices', 'MX Master 1 to 4 and MX Vertical'],
        ['Distribution', 'Microsoft Store · winget · Scoop'],
      ],
      link: {
        href: 'https://github.com/divyangchauhan/Mushak',
        label: 'github.com/divyangchauhan/Mushak',
      },
    },
  },
  {
    id: 'cooperative-ledger',
    name: 'Cooperative Ledger',
    tags: ['desktop'],
    description:
      'An offline Windows app that helps a small cooperative bank track loans, savings and membership dues.',
    tech: ['C#', '.NET 10', 'WPF', 'SQLite'],
    storeUrl: 'https://apps.microsoft.com/detail/9N0N11RTMWHM',
    summary:
      'My uncle is a retired bank manager who helps run a small cooperative bank. He asked me to pull reports from some Excel sheets. Several were out of date, so I offered to build him a ledger.',
    caseStudy: {
      heading: 'Keeping old balances intact',
      body: (
        <>
          <p>
            The bank had no budget for hosting. I built a Windows app that saves
            records in a local SQLite database. I added an Excel importer so my
            uncle could bring over the existing accounts without typing them in
            again.
          </p>
          <p>
            A change in interest rates shouldn&apos;t rewrite last year&apos;s
            balances. I gave each policy an effective date so the ledger can
            look up the rate that applied at the time. My uncle uses it today to
            manage member savings, loans, dues and shares.
          </p>
        </>
      ),
      asideHeading: 'At the bank',
      stack: 'C# · .NET 10 · WPF · SQLite · ClosedXML',
      metrics: [
        ['Hosting cost', '$0'],
        ['Data exchange', 'Excel import and export'],
        ['Status', 'In active use'],
      ],
      link: {
        href: 'https://github.com/divyangchauhan/cooperative-ledger',
        label: 'github.com/divyangchauhan/cooperative-ledger',
      },
    },
  },
]

export const filters = [
  { key: 'all', label: 'All' },
  { key: 'security', label: 'Security' },
  { key: 'ai', label: 'AI' },
  { key: 'desktop', label: 'Desktop' },
]
