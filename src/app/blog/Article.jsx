import Link from 'next/link'
import { posts, formatDate } from '../../data/posts'
import { Arrow } from '../../components/Icons'
import { openGraphImages, siteUrl, twitterCard } from '../site-metadata'
import styles from './article.module.css'

export function articleMetadata({ slug, title, description, date, topic }) {
  const url = `/blog/${slug}`
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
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
    <article className={`wrap ${styles.article}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, '\\u003c'),
        }}
      />
      <header className={styles.header}>
        <Link href="/blog" className="text-link">
          <Arrow direction="left" />
          All posts
        </Link>
        <div className="eyebrow">{topic}</div>
        <h1>{title}</h1>
        <div className={styles.byline}>
          <a href="/#top">Divyang Chauhan</a>
          <time dateTime={date}>{formatDate(date)}</time>
        </div>
      </header>
      <div className={styles.body}>{children}</div>
      {next !== post && (
        <footer className={styles.more}>
          <span className="eyebrow">Read next</span>
          <Link href={`/blog/${next.slug}`}>
            {next.title} <Arrow direction="right" />
          </Link>
        </footer>
      )}
    </article>
  )
}
