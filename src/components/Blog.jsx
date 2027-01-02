import Link from 'next/link'
import { posts, formatDate } from '../data/posts'
import styles from './Blog.module.css'

export default function Blog({ index = false }) {
  const Heading = index ? 'h2' : 'h3'
  // Leave the portfolio with a normal page load so Back restores its hash.
  const PostLink = index ? Link : 'a'
  const entries = index ? posts : posts.slice(0, 2)

  return (
    <section className="wrap section" id="blog" aria-labelledby="blog-title">
      <div className="section-head">
        {index ? (
          <>
            <h1 id="blog-title" className={styles.title}>
              Blog
            </h1>
            <a href="/#blog">
              <span aria-hidden="true">←</span> Back to portfolio
            </a>
          </>
        ) : (
          <>
            <h2 id="blog-title">Blog</h2>
            <a href="/blog">
              All posts <span aria-hidden="true">→</span>
            </a>
          </>
        )}
      </div>
      {entries.map(
        ({ slug, title, description, topic, date, illustration }) => (
          <article key={slug} className={styles.entry}>
            <div className={styles.row}>
              <img
                src={`/assets/blog-${illustration}.svg`}
                width="340"
                height="200"
                alt=""
              />
              <div>
                <div className={styles.meta}>
                  {topic}
                  {date && <time dateTime={date}>{formatDate(date)}</time>}
                </div>
                <Heading>
                  <PostLink href={`/blog/${slug}`}>{title}</PostLink>
                </Heading>
                <p>{description}</p>
              </div>
              <span aria-hidden="true">→</span>
            </div>
          </article>
        ),
      )}
    </section>
  )
}
