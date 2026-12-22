import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const slug = 'role-scope-evidence-for-virtual-assistant-hiring';
const guideSlug = 'recruiting-coordination';

test('pruned role-scope research stays unpublished and recruiting coordination retains its service boundary', () => {
  // The approved December 8 pruning retired the research article while retaining service guides.
  const research = read('app/fleet-content.ts');
  const researchPage = read('app/research/[slug]/page.tsx');
  const sitemap = read('app/sitemap.xml/route.ts');
  for (const source of [research, read('app/research/page.tsx'), sitemap]) assert.ok(!source.includes(slug));
  assert.match(researchPage, /if \(!post\) notFound\(\)/);
  assert.match(sitemap, /researchPosts\.map/);

  const record = JSON.parse(read('app/services/_guide/pages.json'))[guideSlug];
  assert.ok(record, 'published recruiting coordination service remains available');
  assert.equal(new URL(record.url).pathname, `/services/${guideSlug}`);
  assert.match(record.html, /id="handoff"/);
  assert.match(record.html, /The client sets access, coverage hours and approval limits/);
  assert.match(record.html, /href="https:\/\/overseasvirtualassistant\.com\/contact-us"/);

  const typedGuides = read('app/services/[slug]/service-guides.ts');
  const start = typedGuides.indexOf("'recruiting-coordination': {");
  const end = typedGuides.indexOf("'research-and-data-support': {", start);
  assert.ok(start !== -1 && end > start);
  const guide = typedGuides.slice(start, end);
  assert.match(guide, /candidate record updates/);
  assert.match(guide, /The hiring team chooses the interview plan and makes all evaluation and employment decisions/);
  assert.match(guide, /The assistant does not evaluate candidates, reject applicants or make an offer/);
});
