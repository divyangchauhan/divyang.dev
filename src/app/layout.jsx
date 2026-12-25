import '@fontsource-variable/geist'
import '@fontsource/ibm-plex-sans/latin-400.css'
import '@fontsource/ibm-plex-sans/latin-600.css'
import '@fontsource/ibm-plex-sans/latin-700.css'
import '@fontsource/ibm-plex-mono/latin-400.css'
import '@fontsource/ibm-plex-mono/latin-600.css'

import '../index.css'
import '../resume.css'
import '../secondary.css'
import { env } from 'node:process'
import {
  openGraphImages,
  siteDescription,
  siteUrl,
  twitterCard,
} from './site-metadata'
import { Analytics } from '@vercel/analytics/next'

// metadataBase resolves the relative URLs below, and the per-route
// `alternates.canonical` and `openGraph.url` each page declares.
export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Divyang Chauhan | Principal Software Engineer',
    template: '%s | Divyang Chauhan',
  },
  description: siteDescription,
  authors: [{ name: 'Divyang Chauhan' }],
  robots: { index: true, follow: true },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Divyang Chauhan',
    images: openGraphImages,
  },
  twitter: twitterCard,
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon-32.png', type: 'image/png', sizes: '32x32' },
      { url: '/favicon.ico', sizes: 'any' },
    ],
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#ffffff',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try { if(localStorage.getItem('theme') === 'dark') document.documentElement.dataset.theme = 'dark' } catch {}",
          }}
        />
      </head>
      <body>
        {children}
        {env.VERCEL === '1' && <Analytics />}
      </body>
    </html>
  )
}
