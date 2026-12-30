import { PostCover } from '../lib/post-cover';
import guides from '../campaign-guides.json';
import { notFound } from "next/navigation";
import { Header, Footer } from "../components";
import { blogPosts } from "../data";
const PAGE_SIZE = 20;
const campaignPosts = guides.map((post) => ({
  slug: post.slug, title: post.title, excerpt: post.description, published: post.published, minutes: 7, image: post.image,
}));
export function BlogListing({ page = 1 }: { page?: number }) {
  const total = Math.max(1, Math.ceil(blogPosts.length / PAGE_SIZE));
  if (page < 1 || page > total) notFound();
  const posts = blogPosts.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  return (
    <>
      <Header />
      <main id="main-content" className="fleet-main">
        <section className="fleet-hero">
          <div className="container">
            <p className="eyebrow">Blog</p>
            <h1>Practical guides for Philippines-based staffing</h1>
            <p className="lead">
              Browse role-planning, onboarding, access, and operating guides for
              teams working with specialists in the Philippines.
            </p>
          </div>
        </section>
        <section className="section">
          <div className="container">
            <div className="fleet-card-grid">
              {page === 1 &&
                campaignPosts.map((p, index) => (
                  <a
                    className="fleet-card"
                    href={`/blog/${p.slug}`}
                    key={p.slug}
                  >
                    <PostCover slug={p.slug} priority={index === 0} fallback={p.image} />
                    <h2>{p.title}</h2>
                    <p>{p.excerpt}</p>
                    <b>
                      {"published" in p && p.published
                        ? `Published ${new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" }).format(new Date(`${p.published}T00:00:00Z`))}`
                        : `${p.minutes} min read`}
                    </b>
                  </a>
                ))}
              {posts.map((p) => (
                <a className="fleet-card" href={`/blog/${p.slug}`} key={p.slug}>
                  <PostCover slug={p.slug} />
                    <h2>{p.title}</h2>
                  <p>{p.excerpt}</p>
                  <b>{p.minutes} min read</b>
                </a>
              ))}
            </div>
            <nav className="pagination" aria-label="Blog pages">
              {Array.from({ length: total }, (_, i) => i + 1).map((n) => (
                <a
                  className={n === page ? "active" : ""}
                  aria-current={n === page ? "page" : undefined}
                  href={n === 1 ? "/blog" : `/blog/page/${n}`}
                  key={n}
                >
                  {n}
                </a>
              ))}
            </nav>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
export { PAGE_SIZE };
