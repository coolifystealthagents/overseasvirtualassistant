import { defaultSharingImage } from "../../lib/page-metadata";
import { notFound } from 'next/navigation';
import { Header, Footer, CTA, JsonLd } from '../../components';
import { blogPosts, site } from '../../data';
import campaignPosts from '../../campaign-guides.json';
import { ArticleToc } from '../../article-toc';
import { PostCover } from '../../lib/post-cover';
import { CampaignArticle } from '../../campaign-article';

const formatPublicDate = (date: string) => new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${date}T00:00:00Z`));

export function generateStaticParams() {
  return [...campaignPosts, ...blogPosts].map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = campaignPosts.find((post) => post.slug === slug);
  if (guide) return { title: guide.title, description: guide.description, alternates: { canonical: `https://overseasvirtualassistant.com/blog/${slug}` }, openGraph: { title: guide.title, description: guide.description, url: `${site.url}/blog/${slug}`, type: 'article', publishedTime: guide.published, images: [{ url: `https://overseasvirtualassistant.com${guide.image.src}`, alt: guide.image.alt }] } };
  const post = blogPosts.find((p)=>p.slug===slug);
  return {
    title: post?.title || 'Overseas VA guide',
    description: post?.excerpt,
    alternates: { canonical: `${site.url}/blog/${slug}` },
    openGraph: { title: post?.title, description: post?.excerpt, url: `${site.url}/blog/${slug}`, type: 'article', publishedTime: post?.updated, images: [defaultSharingImage] },
  };
}

export default async function Post({ params }: { params: Promise<{ slug: string }> }) {
 const { slug } = await params;
 const guide = campaignPosts.find((post) => post.slug === slug);
 if (guide) return <CampaignArticle post={guide} />;
 const post = blogPosts.find((p)=>p.slug===slug);
  if (!post) notFound();
 const articleSchema = {
   '@context': 'https://schema.org',
   '@type': 'Article',
   headline: post.title,
   description: post.excerpt,
   dateModified: post.updated,
   datePublished: post.updated,
   author: { '@type': 'Organization', name: site.brand, url: site.url },
   publisher: { '@type': 'Organization', name: site.brand, url: site.url },
   mainEntityOfPage: `${site.url}/blog/${post.slug}`,
   citation: post.sources.map((source)=>source.url),
 };
 const faqSchema = {
   '@context': 'https://schema.org',
   '@type': 'FAQPage',
   mainEntity: post.faqs.map((faq)=>({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer } })),
 };
 const breadcrumbSchema = {
   '@context': 'https://schema.org',
   '@type': 'BreadcrumbList',
   itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: site.url },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: `${site.url}/blog` },
    { '@type': 'ListItem', position: 3, name: post.title, item: `${site.url}/blog/${post.slug}` },
   ],
 };
 const headings = ['Key takeaways', ...post.sections.map(section => section.heading), 'Questions for the hiring call', 'FAQ', 'Sources', 'Related guides'];
 const seen = new Map<string, number>();
 const items = headings.map(text => {
   const base = text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
   const count = seen.get(base) || 0;
   seen.set(base, count + 1);
   return { id: count ? `${base}-${count + 1}` : base, text };
 });
 const end = post.sections.length + 1;
 return <><Header/><main id="main-content" className="section"><JsonLd data={articleSchema}/><JsonLd data={faqSchema}/><JsonLd data={breadcrumbSchema}/><div className="editorial-layout"><ArticleToc items={items}/><article className="container article editorial-prose"><p className="eyebrow">Philippines staffing guide</p><h1>{post.title}</h1><PostCover slug={post.slug} hero/><p className="lead">{post.excerpt}</p><div className="meta-row"><span>{post.minutes} min read</span><span>Updated <time dateTime={post.updated}>{formatPublicDate(post.updated)}</time></span></div><div className="card takeaways"><h2 id={items[0].id}>Key takeaways</h2><ul className="list">{post.takeaways.map((item)=><li key={item}>{item}</li>)}</ul></div>{post.sections.map((section,index)=><section className="card article-block" key={section.heading}><h2 id={items[index + 1].id}>{section.heading}</h2><p>{section.body}</p>{section.bullets ? <ul className="list">{section.bullets.map((bullet)=><li key={bullet}>{bullet}</li>)}</ul> : null}</section>)}<section className="card"><h2 id={items[end + 0].id}>Questions for the hiring call</h2><p className="quote">&quot;I want help with these tasks first: [tasks]. Here are examples of good work. Here is what you should send back for approval. Can you show me how you would handle the first three items?&quot;</p><p>Use this on a call with a Philippines staffing provider or Filipino freelancer. It keeps the discussion on the work instead of broad promises.</p></section><section className="card"><h2 id={items[end + 1].id}>FAQ</h2>{post.faqs.map((faq)=><div key={faq.question}><h3>{faq.question}</h3><p>{faq.answer}</p></div>)}</section><section className="card"><h2 id={items[end + 2].id}>Sources</h2><p>Use these references for background. Ask a qualified adviser about legal, tax, security, or worker-classification questions that apply to your company.</p><ul className="list">{post.sources.map((source)=><li key={source.url}><a href={source.url}>{source.name}</a>: {source.note}</li>)}</ul></section><section className="card related"><h2 id={items[end + 3].id}>Related guides</h2>{blogPosts.filter((p)=>p.slug!==post.slug).slice(0,3).map((p)=><a className="pill" href={`/blog/${p.slug}`} key={p.slug}>{p.title}</a>)}</section></article></div><CTA/></main><Footer/></>;
}
