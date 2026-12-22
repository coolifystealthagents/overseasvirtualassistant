import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('global navigation is exactly Home, Services, Contact Us plus the required attribution', () => {
  const header = read('app/site-header.tsx');
  assert.match(header, /const links = \[\['Home','\/'\],\['Services','\/services'\],\['Contact Us','\/contact-us'\]\]/);
  assert.match(header, /Powered by <a[^>]+>StealthAgents<\/a>/);
  const shell = read('app/_refresh/Shell.tsx');
  const nav = shell.match(/<nav className="rf-nav"[^>]*>(.*?)<\/nav>/s)?.[1] ?? '';
  assert.deepEqual([...nav.matchAll(/<a href="([^"]+)">([^<]+)<\/a>/g)].map((match) => match.slice(1)), [
    ['/', 'Home'], ['/services', 'Services'], ['/contact-us', 'Contact Us'],
  ]);
  assert.match(shell, /className="rf-powered" href="https:\/\/stealthagents\.com\/">Powered by StealthAgents<\/a>/);
  assert.match(read('app/components.tsx'), /export function Header[^\n]*<ShellHeader\/>/);
});

test('contact page preserves the mandated visible label sequence and trust evidence', () => {
  const form = read('app/contact-us/StandardContactForm.tsx');
  const ordered = ['First Name *', 'Last Name *', 'Email *', 'Phone Number *', 'Website *', 'Company *', 'How many virtual assistants do you need? *', 'What industry is your business in? *'];
  let cursor = -1;
  for (const label of ordered) { const next = form.indexOf(label); assert.ok(next > cursor, `${label} must appear in sequence`); cursor = next; }
  assert.match(form, /Start Today With Stealth Agents/);
  assert.match(form, /data-acr-managed="react"/);
  const page = read('app/contact-us/page.tsx');
  assert.match(page, /import Contact from '\.\.\/_refresh\/Contact'/);
  assert.match(page, /export default Contact/);
  const contact = read('app/_refresh/Contact.tsx');
  assert.match(contact, /<StandardContactForm endpoint="\/api\/contact" encoding="form"\/>/);
  assert.match(contact, /<Reviews\/>/);
  assert.match(contact, /<Team\/>/);
  const experience = read('app/_refresh/Experience.tsx');
  assert.match(experience, /src="\/refresh\/team-bacolod\.jpg" alt="The official StealthAgents team together in Bacolod, Philippines"/);
  assert.match(experience, /Reviews of our parent company, StealthAgents/);
  assert.match(read('app/_refresh/Shell.tsx'), /src="\/refresh\/stealth-agents-parent\.png"/);
  const provenance = JSON.parse(read('app/review-provenance.json'));
  assert.equal(provenance.records.length, 10);
  assert.equal(new Set(provenance.records.map((record) => record.name)).size, 10);
  assert.ok(provenance.records.every((record) => record.body && record.detail && record.headline));
  const reviewSection = experience.slice(experience.indexOf('export function Reviews()'), experience.indexOf('export function Team()'));
  const publishedReviews = [...reviewSection.matchAll(/\['([^']+)','([^']+)'\]/g)];
  assert.equal(publishedReviews.length, 3);
  for (const [, name, quote] of publishedReviews) {
    assert.ok(provenance.records.some((record) => record.name === name && record.body === quote), `unverified published review: ${name}`);
  }
});

test('lead endpoint validates, rate limits, rejects spam, and forwards to the configured backend', () => {
  const route = read('app/api/contact/route.ts');
  for (const gate of ['sameOrigin', 'rateLimited', 'website_url', 'LEAD_INGEST_URL', 'LEAD_AUTH_TOKEN', 'application/x-www-form-urlencoded', 'EMAIL.test', 'PHONE.test']) assert.ok(route.includes(gate), `${gate} missing`);
  assert.match(route, /result\?\.ok!==true/);
  assert.match(route, /sendLeadFallbackToMattermost/);
  assert.match(read('app/acr-client.tsx'), /acrManaged==='react'/);
});

test('conversion sequence, services, and long-form editorial controls remain explicit', () => {
  assert.match(read('app/thank-you/page.tsx'), /Next, choose a time for your consultation/);
  assert.match(read('app/thanks-whats-next/page.tsx'), /What happens next/);
  const servicePage = read('app/services/[slug]/page.tsx');
  assert.match(servicePage, /serviceRecords/);
  assert.match(servicePage, /<ServiceGuide page=\{serviceRecords\[slug\]\}/);
  const serviceGuides = JSON.parse(read('app/services/_guide/pages.json'));
  assert.ok(Object.keys(serviceGuides).length > 0, 'published service guides are present');
  for (const [slug, guide] of Object.entries(serviceGuides)) {
    assert.equal(new URL(guide.url).pathname, `/services/${slug}`);
    for (const section of ['scope', 'handoff', 'workflow', 'questions']) {
      assert.ok(guide.html.includes(`id="${section}"`), `${slug}: missing ${section}`);
      assert.ok(guide.html.includes(`href="#${section}"`), `${slug}: missing ${section} navigation`);
    }
    assert.match(guide.html, /approval limits/i, `${slug}: decision boundary`);
    assert.match(guide.html, /href="https:\/\/overseasvirtualassistant\.com\/contact-us"/, `${slug}: contact CTA`);
  }
  const enhancer = read('app/article-enhancer.tsx');
  assert.match(enhancer, /\^\\\/\(blog\|research\)/);
  assert.doesNotMatch(enhancer, /querySelector<HTMLElement>\('main article,/);
  assert.match(enhancer, /editorial-layout/);
  assert.match(enhancer, /On this page/);
  assert.match(enhancer, /Related service field guides/);
  assert.match(read('app/v3.css'), /position:sticky/);
});

test('metadata, redirects, sitemap, security, and assets meet release contracts', () => {
  const layout = read('app/layout.tsx');
  assert.match(layout, /metadataBase/);
  assert.match(layout, /manifest: '\/manifest\.webmanifest'/);
  assert.match(layout, /\.\/v3\.css/);
  const config = read('next.config.mjs');
  for (const header of ['Strict-Transport-Security', 'Content-Security-Policy', 'Permissions-Policy', 'X-Content-Type-Options', 'Referrer-Policy']) assert.match(config, new RegExp(header));
  assert.match(config, /source: '\/contact', destination: '\/contact-us', permanent: true/);
  const middleware = read('middleware.ts');
  assert.match(middleware, /canonicalHost = 'overseasvirtualassistant\.com'/);
  assert.match(middleware, /cf-visitor/);
  assert.match(middleware, /NextResponse\.redirect\(destination, 308\)/);
  const sitemap = read('app/sitemap.xml/route.ts');
  assert.match(sitemap, /"\/about"/);
  assert.match(sitemap, /"\/contact-us"/);
  assert.match(sitemap, /new Set\(urls\)/);
  assert.match(sitemap, /uniqueUrls\.map/);
  assert.ok(!sitemap.includes('"/contact",'));
  for (const asset of ['public/images/stealth-agents-team.webp', 'public/images/stealth-agents-logo-black.png']) assert.ok(existsSync(new URL(`../${asset}`, import.meta.url)), `${asset} missing`);
});

test('visible application source contains no em dash or spaced double hyphen', () => {
  const files = ['app/site-header.tsx','app/components.tsx','app/contact-us/page.tsx','app/contact-us/StandardContactForm.tsx','app/services/page.tsx','app/services/[slug]/page.tsx','app/about/page.tsx','app/thank-you/page.tsx','app/thanks-whats-next/page.tsx'];
  for (const file of files) { const source = read(file); assert.doesNotMatch(source, /[—–]|\s--\s/, file); }
});

test('homepage hero is one clean visual without decorative boxes or numbering', () => {
  const experience = read('app/_refresh/Experience.tsx');
  const hero = experience.slice(experience.indexOf('function Hero('), experience.indexOf('function Work('));
  const css = read('app/_refresh/refresh.css');
  for (const forbidden of ['ova-photo-caption', 'ova-float-top', 'ova-float-bottom', 'ova-orbit', 'padStart(2', 'ova-zone-index']) {
    assert.ok(!hero.includes(forbidden), `homepage still contains ${forbidden}`);
  }
  assert.ok(!/\b0[1-9]\s*\//.test(hero), 'homepage still contains a decorative zero-padded section label');
  assert.equal((hero.match(/<figure className="rf-hero-photo">/g) || []).length, 1);
  assert.match(hero, /src="\/refresh\/home-hero-executive-1280\.webp"/);
  assert.match(hero, /href="\/contact-us"[^>]*>\{services \? 'Find your support' : 'Book a free consultation'\}/);
  assert.ok(!hero.includes('filipino-virtual-assistant-workday.svg'), 'boxed SVG hero asset is still in use');
  for (const width of [480, 800, 1280, 1600]) {
    assert.ok(hero.includes(`/refresh/home-hero-executive-${width}.webp ${width}w`), `missing responsive source ${width}`);
    assert.ok(existsSync(new URL(`../public/refresh/home-hero-executive-${width}.webp`, import.meta.url)));
  }
  assert.match(css, /\.rf-atlas\.rf-home-page \.rf-hero-grid\s*\{[^}]*grid-template-columns:\s*minmax\(0, 1fr\) minmax\(0, 1\.06fr\)/);
  assert.match(css, /\.rf-atlas\.rf-home-page \.rf-hero-photo img\s*\{[^}]*object-fit:\s*cover/);
  assert.match(experience, /src="\/refresh\/team-bacolod\.jpg"/);
});
