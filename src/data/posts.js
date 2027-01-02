export const shrutiPost = {
  slug: 'shruti-latency',
  topic: 'Speech recognition',
  illustration: 'shruti',
  title: "How I cut Shruti's wait after dictation by 95%",
  description:
    'On my PC, the median wait after an 11-second clip fell from 1,576 ms to 81 ms with TinyASR English.',
}

export const codingAgent = {
  slug: 'the-test-my-coding-agent-missed',
  title: 'The test my coding agent missed',
  topic: 'AI-led development',
  date: '2026-12-25',
  description:
    'All 24 tests passed. Clicking Skills still highlighted Contact. Here is the prompt I would give Codex for test 25.',
  illustration: 'navigation',
}

export const cookieScope = {
  slug: 'why-one-logout-broke-two-apps',
  title: 'Why one logout broke two apps',
  topic: 'Security',
  date: '2026-12-25',
  description:
    'Two apps shared a session cookie. Run three Playwright tests to see why fixing logout meant changing login.',
  illustration: 'cookie',
}

export const posts = [shrutiPost, codingAgent, cookieScope]

const dateFormat = new Intl.DateTimeFormat('en-US', {
  timeZone: 'UTC',
  year: 'numeric',
  month: 'short',
  day: 'numeric',
})

export function formatDate(date) {
  return dateFormat.format(new Date(date))
}
