import Nav from '../components/Nav'
import Hero from '../components/Hero'
import Projects from '../components/Projects'
import Blog from '../components/Blog'
import Experience from '../components/Experience'
import Skills from '../components/Skills'
import Contact from '../components/Contact'
import HashScroll from './hash-scroll'
import {
  openGraphImages,
  siteDescription,
  siteUrl,
  twitterCard,
} from './site-metadata'

const title = 'Divyang Chauhan | Principal Software Engineer'

export const metadata = {
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Divyang Chauhan',
    url: '/',
    title,
    description: siteDescription,
    images: openGraphImages,
  },
  twitter: { ...twitterCard, title, description: siteDescription },
}

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Divyang Chauhan',
  url: siteUrl,
  email: 'mailto:divyang@divyang.dev',
  jobTitle: 'Principal Software Engineer',
  worksFor: { '@type': 'Organization', name: 'NST Cyber' },
  description: siteDescription,
  sameAs: [
    'https://github.com/divyangchauhan',
    'https://www.linkedin.com/in/divyangchauhan',
  ],
  knowsAbout: [
    'Applied artificial intelligence',
    'AI agent systems',
    'Evaluation harnesses',
    'Backend engineering',
    'Cloud infrastructure',
    'Application security',
    'Smart contract security',
  ],
}

export default function Home() {
  return (
    <div id="dc-portfolio">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <HashScroll />
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Nav />
      <Hero />
      <main id="main-content" tabIndex={-1}>
        <Projects />
        <Blog />
        <Experience />
        <Skills />
      </main>
      <Contact />
    </div>
  )
}
