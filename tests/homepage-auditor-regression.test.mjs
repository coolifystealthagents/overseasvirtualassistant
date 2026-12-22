import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('homepage auditor contract', () => {
  const page = read('app/page.tsx');
  const experience = read('app/_refresh/Experience.tsx');
  const hero = experience.slice(experience.indexOf('function Hero('), experience.indexOf('function Work('));
  const chrome = read('app/components.tsx');
  const shell = read('app/_refresh/Shell.tsx');
  const layout = read('app/layout.tsx');
  assert.match(page, /import Experience from "\.\/_refresh\/Experience"/);
  assert.match(page, /return <Experience\/>/);
  assert.match(experience, /<Hero services=\{services\}\/>/);
  assert.equal((experience.match(/<h1\b/g) || []).length, 1);
  assert.match(hero, /<h1>\{heading\}<\/h1>/);
  assert.match(hero, /alt="Two administrative professionals collaborating on a laptop and paperwork"/);
  assert.doesNotMatch(hero, /alt=["']\s*["']/);
  assert.match(chrome, /export function Header[^\n]*<ShellHeader\/>/);
  assert.match(shell, /<img src="\/logo\.svg" alt=\{c\.brand\+' logo'\}/);
  assert.ok(existsSync(new URL('../public/refresh/home-hero-executive-1280.webp', import.meta.url)));
  const title = layout.match(/default:\s*'([^']+)'/)?.[1] ?? '';
  assert.ok(title.length >= 30 && title.length <= 60, `title length was ${title.length}`);
});
