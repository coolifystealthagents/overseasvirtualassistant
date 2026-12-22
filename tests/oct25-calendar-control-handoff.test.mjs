import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const slug = 'overseasvirtualassistant-measuring-response-time-for-calendar-control';
const guideSlug = 'calendar-and-inbox-management';

test('pruned calendar-control research stays unpublished and the calendar handoff remains available', () => {
  // The December 8 approved content pruning removed this historical research post.
  const research = read('app/fleet-content.ts');
  const researchPage = read('app/research/[slug]/page.tsx');
  const listing = read('app/research/page.tsx');
  const sitemap = read('app/sitemap.xml/route.ts');
  for (const source of [research, listing, sitemap]) assert.ok(!source.includes(slug), 'retired research is not listed');
  assert.match(researchPage, /generateStaticParams\(\) \{ return researchPosts\.map/);
  assert.match(researchPage, /if \(!post\) notFound\(\)/);
  assert.match(sitemap, /researchPosts\.map/);

  const record = JSON.parse(read('app/services/_guide/pages.json'))[guideSlug];
  assert.ok(record, 'published calendar and inbox service remains available');
  assert.equal(new URL(record.url).pathname, `/services/${guideSlug}`);
  assert.match(record.html, /id="handoff"/);
  assert.match(record.html, /Check the slot against the source calendar before confirming/);
  assert.match(record.html, /The client sets access, coverage hours and approval limits/);
  assert.match(record.html, /href="https:\/\/overseasvirtualassistant\.com\/contact-us"/);
});
