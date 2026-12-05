import { describe, expect, it } from 'vitest';
import sitemap from './sitemap';

describe('sitemap indexability', () => {
  it('keeps noindex locales out and uses real lastmod dates', async () => {
    const entries = await sitemap();
    const urls = entries.map((entry) => entry.url);

    expect(urls.filter((url) => /\/kutuphane$/.test(url))).toEqual([
      expect.stringMatching(/\/tr\/kutuphane$/),
    ]);
    expect(urls.filter((url) => /\/sigorta-kutuphanesi$/.test(url))).toEqual([
      expect.stringMatching(/\/tr\/sigorta-kutuphanesi$/),
    ]);
    expect(urls.every((url) => !url.includes('/en/motor/'))).toBe(true);

    for (const entry of entries) {
      expect(entry.lastModified).toBeInstanceOf(Date);
      expect(Number.isNaN(entry.lastModified.getTime())).toBe(false);
      if (entry.alternates?.languages) {
        for (const href of Object.values(entry.alternates.languages)) {
          expect(href).not.toMatch(/\/(en|ru|uk|ar)\/(kutuphane|sigorta-kutuphanesi)$/);
          expect(href).not.toMatch(/\/(en|ru|uk|ar)\/motor\//);
        }
      }
    }
  });
});
