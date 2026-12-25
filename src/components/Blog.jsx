import Link from 'next/link'
import { posts, formatDate } from '../data/posts'
import { Arrow } from './Icons'
import styles from './Blog.module.css'

export default function Blog({ index = false }) {
  const Title = index ? 'h1' : 'h2'
  const Heading = index ? 'h2' : 'h3'
  return (
    <section
      className={`wrap section ${styles.blog}`}
      id="blog"
      aria-labelledby="blog-title"
    >
      <div className="section-head">
        <Title className="section-title" id="blog-title">
          Blog
        </Title>
        {index ? (
          <a className="text-link" href="/#blog">
            <Arrow direction="left" />
            Back to portfolio
          </a>
        ) : (
          <Link href="/blog" className="text-link">
            All posts <Arrow direction="right" />
          </Link>
        )}
      </div>
      {(index ? posts : posts.slice(0, 2)).map(
        ({ slug, topic, title, description, date, illustration }) => (
          <article key={slug} className={styles.entry}>
            <Link href={`/blog/${slug}`} aria-labelledby={slug}>
              <div
                className={`${styles.art} ${styles[illustration]}`}
                aria-hidden="true"
              />
              <div className={styles.copy}>
                <div className={styles.meta}>
                  <span className="eyebrow">{topic}</span>
                  <time dateTime={date}>{formatDate(date)}</time>
                </div>
                <Heading id={slug}>{title}</Heading>
                <p>{description}</p>
              </div>
              <Arrow direction="right" />
            </Link>
          </article>
        ),
      )}
    </section>
  )
}
