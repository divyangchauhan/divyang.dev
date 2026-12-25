import Blog from '../../components/Blog'
import { openGraphImages, twitterCard } from '../site-metadata'

const title = 'Blog | Divyang Chauhan'
const description =
  'Engineering notes by Divyang Chauhan on working with coding agents, testing software and securing web applications.'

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
