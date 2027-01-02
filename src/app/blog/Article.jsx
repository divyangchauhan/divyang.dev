import Link from 'next/link'
import { posts, formatDate } from '../../data/posts'
import { openGraphImages, siteUrl, twitterCard } from '../site-metadata'
import './article.css'

export function articleMetadata({ slug, title, description, date, topic }) {
  const url = `/blog/${slug}`
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      locale: 'en_US',
      siteName: 'Divyang Chauhan',
      url,
      title,
      description,
      publishedTime: date,
      authors: [siteUrl],
      section: topic,
      images: openGraphImages,
    },
    twitter: { ...twitterCard, title, description },
  }
}

export default function Article({ post, children }) {
  const { slug, title, date, topic, description } = post
  const next = posts[(posts.indexOf(post) + 1) % posts.length]
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: title,
    description,
    articleSection: topic,
    datePublished: date,
    url: `${siteUrl}/blog/${slug}`,
    author: { '@type': 'Person', name: 'Divyang Chauhan', url: siteUrl },
    image: siteUrl + openGraphImages[0].url,
  }

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, '\\u003c'),
        }}
      />
      <header className="hero post-header">
        <div className="wrap">
          <Link href="/blog">
            <span aria-hidden="true">←</span> All posts
          </Link>
          <h1>{title}</h1>
          <div className="post-byline">
            By Divyang Chauhan
            {date && <time dateTime={date}>{formatDate(date)}</time>}
          </div>
        </div>
      </header>
      <div className="wrap post-body">
        {children}
        <footer>
          <span>Read next</span>
          <Link href={`/blog/${next.slug}`}>
            {next.title} <span aria-hidden="true">→</span>
          </Link>
        </footer>
      </div>
    </article>
  )
}
