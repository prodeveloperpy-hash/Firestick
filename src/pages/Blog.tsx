import { useEffect } from "react";
import { CtaSection, PageHero } from "../components/PageParts";
import { Icon } from "../components/ui";
import { formatDate, posts, type Post, type PostBlock } from "../data/posts";
import { Link, usePageMeta } from "../router";
import { NotFoundPage } from "./NotFound";

function PostCard({ post }: { post: Post }) {
  return (
    <article className="post-card">
      <Link href={`/blog/${post.slug}`} className="post-card-link">
        <div className="post-cover">
          <img src={post.image} alt={post.imageAlt} loading="lazy" />
        </div>
        <div className="post-meta">
          <span className="post-tag">{post.category}</span>
          <span>
            <Icon name="clock" size={13} /> {post.readTime}
          </span>
        </div>
        <h3>{post.title}</h3>
        <p>{post.excerpt}</p>
        <div className="post-foot">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span className="read-more">
            Read article <Icon name="arrow" size={16} />
          </span>
        </div>
      </Link>
    </article>
  );
}

export function BlogPage() {
  usePageMeta(
    "Blog | TV Packages",
    "Setup guides, streaming tips and device advice to help you get the most from your IPTV entertainment.",
  );

  return (
    <main>
      <PageHero
        eyebrow="Tv Packages blog"
        title={
          <>
            Guides, tips & <em>streaming advice.</em>
          </>
        }
        lead="Helpful articles to get you set up quickly and enjoy smoother viewing on every screen."
      />
      <section className="section blog-section">
        <div className="container">
          <div className="post-grid">
            {posts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>
      <CtaSection />
    </main>
  );
}

/** Renders [label](url) inside post text as links. */
function rich(text: string) {
  return text.split(/(\[[^\]]+\]\([^)]+\))/).map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!link) return part;
    return link[2].startsWith("http") ? (
      <a key={i} href={link[2]} target="_blank" rel="noopener noreferrer">
        {link[1]}
      </a>
    ) : (
      <Link key={i} href={link[2]}>
        {link[1]}
      </Link>
    );
  });
}

function Block({ block, body }: { block: PostBlock; body: PostBlock[] }) {
  switch (block.type) {
    case "h2":
      return <h2 id={block.id}>{block.text}</h2>;
    case "answer":
      return (
        <div className="quick-answer">
          <strong>Quick Answer</strong>
          <p>{block.text}</p>
        </div>
      );
    case "toc":
      return (
        <nav className="post-toc" aria-label="In this guide">
          <strong>In this guide</strong>
          <ul>
            {body.map(
              (b) =>
                b.type === "h2" &&
                b.id && (
                  <li key={b.id}>
                    <a href={`#${b.id}`}>{b.text}</a>
                  </li>
                ),
            )}
          </ul>
        </nav>
      );
    case "image":
      return (
        <figure className="article-cover article-inline">
          <img src={block.src} alt={block.alt} loading="lazy" />
        </figure>
      );
    case "cards":
      return (
        <div className="post-cards">
          {block.items.map((item) => (
            <div key={item.title}>
              <strong>{item.title}</strong>
              <span>{item.text}</span>
            </div>
          ))}
        </div>
      );
    case "checklist":
      return (
        <ul className="post-checklist">
          {block.items.map((item) => (
            <li key={item}>{rich(item)}</li>
          ))}
        </ul>
      );
    case "faq":
      return (
        <div className="post-faq">
          {block.items.map(([question, answer]) => (
            <details key={question}>
              <summary>
                <h3>{question}</h3>
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      );
    case "cta":
      return (
        <div className="post-cta">
          <strong>{block.title}</strong>
          <p>{block.text}</p>
          <div>
            <Link href="/contact" className="post-btn">
              Contact the Team
            </Link>
            <Link href="/packages" className="post-btn alt">
              Know About Our Packages
            </Link>
          </div>
        </div>
      );
    case "p":
      return <p>{rich(block.text)}</p>;
    case "h3":
      return <h3>{block.text}</h3>;
    case "note":
      return <blockquote>{rich(block.text)}</blockquote>;
    case "table":
      return (
        <div className="prose-table">
          <table>
            <thead>
              <tr>
                {block.head.map((cell) => (
                  <th key={cell}>{cell}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, i) => (
                    <td key={i}>{rich(cell)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "ul":
      return (
        <ul>
          {block.items.map((item) => (
            <li key={item}>{rich(item)}</li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol>
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      );
  }
}

export function BlogPostPage({ slug }: { slug: string }) {
  const post = posts.find((p) => p.slug === slug);
  usePageMeta(
    post ? (post.seoTitle ?? `${post.title} | TV Packages Blog`) : "Article not found | TV Packages",
    post?.excerpt ?? "",
    post?.og,
  );
  useEffect(() => {
    if (!post?.schema) return;
    const el = document.createElement("script");
    el.type = "application/ld+json";
    el.text = JSON.stringify(post.schema);
    document.head.appendChild(el);
    return () => el.remove();
  }, [post]);
  if (!post) return <NotFoundPage />;

  const related = posts.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <main>
      <PageHero
        eyebrow={
          <Link href="/blog" className="back-link">
            <Icon name="back" size={14} /> Back to blog
          </Link>
        }
        title={post.title}
      >
        <div className="post-meta hero-meta">
          <span className="post-tag">{post.category}</span>
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          {post.author && <span>By {post.author}</span>}
          <span>
            <Icon name="clock" size={13} /> {post.readTime}
          </span>
        </div>
      </PageHero>
      <section className="section article-section">
        <div className="container">
          <article className="prose">
            <figure className="article-cover">
              <img src={post.image} alt={post.imageAlt} />
            </figure>
            {post.body.map((block, i) => (
              <Block key={i} block={block} body={post.body} />
            ))}
          </article>
        </div>
      </section>
      {related.length > 0 && (
        <section className="section related-section">
          <div className="container">
            <div className="section-heading centered">
              <div className="eyebrow">Keep reading</div>
              <h2>
                More from the <em>blog.</em>
              </h2>
            </div>
            <div className="post-grid two">
              {related.map((p) => (
                <PostCard key={p.slug} post={p} />
              ))}
            </div>
          </div>
        </section>
      )}
      <CtaSection />
    </main>
  );
}
