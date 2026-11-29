import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { describe, expect, it } from 'vitest';

import { faq } from './features/landing/model/landing-content.ts';

const root = process.cwd();
const indexHtml = readFileSync(join(root, 'index.html'), 'utf8');

function structuredData(): {
  '@graph': { '@type': string; mainEntity?: { name: string; acceptedAnswer: { text: string } }[] }[];
} {
  const raw = indexHtml.split('application/ld+json">')[1].split('</script>')[0].replace(/<\\\//g, '</');
  return JSON.parse(raw);
}

describe('search and answer-engine markup in index.html', () => {
  it('lists the same FAQ as the landing page', () => {
    const node = structuredData()['@graph'].find((n) => n['@type'] === 'FAQPage');
    const pairs = node?.mainEntity?.map((e) => ({ q: e.name, a: e.acceptedAnswer.text }));
    expect(pairs).toEqual(faq);
  });

  it('has a title, description, canonical link and social image', () => {
    for (const marker of [
      '<title>',
      'name="description"',
      'rel="canonical"',
      'property="og:image"',
      'name="twitter:image"',
    ]) {
      expect(indexHtml).toContain(marker);
    }
  });

  it('keeps a no-JavaScript fallback with a heading and every FAQ question', () => {
    const fallback = indexHtml.split('<noscript>')[1].split('</noscript>')[0];
    expect(fallback).toContain('<h1>');
    for (const { q } of faq) expect(fallback).toContain(q.replace(/&/g, '&amp;'));
  });

  it('serves real robots.txt, sitemap.xml and llms.txt files', () => {
    for (const file of ['robots.txt', 'sitemap.xml', 'llms.txt', 'og-image.png']) {
      expect(readFileSync(join(root, 'public', file)).length).toBeGreaterThan(50);
    }
    expect(readFileSync(join(root, 'public', 'robots.txt'), 'utf8')).toContain(
      'Sitemap: https://demo.occidentale.eu/sitemap.xml',
    );
  });
});
