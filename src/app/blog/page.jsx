import Blog from '../../components/Blog'
import { openGraphImages, twitterCard } from '../site-metadata'

const title = 'Blog — Divyang Chauhan'
const description =
  'Divyang Chauhan writes about building Shruti, testing code with AI agents and fixing web security bugs.'

export const metadata = {
  title: 'Blog',
  description,
  alternates: { canonical: '/blog' },
  openGraph: {
    type: 'website',
    siteName: 'Divyang Chauhan',
    title,
    description,
    url: '/blog',
    images: openGraphImages,
  },
  twitter: { ...twitterCard, title, description },
}

export default function BlogIndex() {
  return <Blog index />
}
