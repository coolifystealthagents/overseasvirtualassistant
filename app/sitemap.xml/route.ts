import { researchPosts } from "../fleet-content";
import { blogPosts } from "../data";
import campaignPosts from "../campaign-guides.json";
import refreshContent from "../_refresh/content.json";
import serviceRecords from "../services/_guide/pages.json";
import { alternatives } from "../alternatives/data";
import { PAGE_SIZE } from "../blog/blog-listing";

const base = "https://overseasvirtualassistant.com";

export function GET() {
  const pages = [
    "",
    "/services",
    "/about",
    "/blog",
    "/research",
    "/research/hire-overseas-virtual-assistant",
    "/alternatives",
    "/pricing",
    "/contact-us",
    "/privacy",
    "/terms",
    "/cancellation-policy",
  ];
  const blogPages = Array.from(
    { length: Math.max(1, Math.ceil(blogPosts.length / PAGE_SIZE)) },
    (_, i) => i + 1
  )
    .filter((n) => n > 1)
    .map((n) => `/blog/page/${n}`);
  const urls = [
    ...pages,
    ...refreshContent.services.map((service) => `/services/${service.slug}`),
    ...Object.keys(serviceRecords).map((slug) => `/services/${slug}`),
    ...campaignPosts.map((post) => `/blog/${post.slug}`),
    ...blogPosts.map((post) => `/blog/${post.slug}`),
    ...blogPages,
    ...researchPosts.map((post) => `/research/${post.slug}`),
    ...alternatives.map((item) => `/alternatives/${item.slug}`),
  ];
  const uniqueUrls = [...new Set(urls)];
  const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${uniqueUrls.map((path) => `<url><loc>${base}${path}</loc></url>`).join("")}</urlset>`;
  return new Response(xml, { headers: { "Content-Type": "application/xml" } });
}
