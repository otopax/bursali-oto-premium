import fs from 'fs';
import path from 'path';
import { getAllArticles, getAvailableArticleLocales } from '@/lib/mdxUtils';
import { MarkdownContentRepository } from '@/infrastructure/repositories/MarkdownContentRepository';
import { SEO_ENGINE_CODES, faultMatchesEngine, latestFaultDate } from '@/lib/engineHub';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.bursaliotoservis.com';
const LOCALES = ['tr', 'en', 'ru', 'uk', 'ar'];
const DEFAULT_LOCALE = 'tr';

// Tam 5 dilde yayında ve indexlenebilir sayfalar
const LOCALIZED_STATIC_PATHS = [
  '',
  '/otomatik-sanziman-tamiri',
  '/fethiye-bmw-servisi',
  '/fethiye-mercedes-servisi',
  '/porsche-mercedes-ozel-servis',
  '/fethiye-7-24-oto-cekici',
  '/gocek-cekici',
  '/kalkan-kas-yol-yardim',
  '/oludeniz-yol-yardim',
  '/hakkimizda',
  '/seffaf-fiyatlandirma',
  '/english-speaking-mechanic',
];

// Yalnızca Türkçe gövdesi indexlenen statik sayfalar.
// Diğer diller noindex olduğu için sitemap ve hreflang dışında kalır.
const TR_ONLY_STATIC_PATHS = [
  '/kutuphane',
  '/sigorta-kutuphanesi',
];

const PAGE_SOURCE = {
  '': 'src/app/[locale]/page.js',
  '/otomatik-sanziman-tamiri': 'src/app/[locale]/otomatik-sanziman-tamiri/page.js',
  '/fethiye-bmw-servisi': 'src/app/[locale]/fethiye-bmw-servisi/page.js',
  '/fethiye-mercedes-servisi': 'src/app/[locale]/fethiye-mercedes-servisi/page.js',
  '/porsche-mercedes-ozel-servis': 'src/app/[locale]/porsche-mercedes-ozel-servis/page.js',
  '/fethiye-7-24-oto-cekici': 'src/app/[locale]/fethiye-7-24-oto-cekici/page.js',
  '/gocek-cekici': 'src/app/[locale]/gocek-cekici/page.js',
  '/kalkan-kas-yol-yardim': 'src/app/[locale]/kalkan-kas-yol-yardim/page.js',
  '/oludeniz-yol-yardim': 'src/app/[locale]/oludeniz-yol-yardim/page.js',
  '/hakkimizda': 'src/app/[locale]/hakkimizda/page.js',
  '/seffaf-fiyatlandirma': 'src/app/[locale]/seffaf-fiyatlandirma/page.js',
  '/english-speaking-mechanic': 'src/app/[locale]/english-speaking-mechanic/page.js',
  '/kutuphane': 'src/app/[locale]/kutuphane/page.js',
  '/sigorta-kutuphanesi': 'src/app/[locale]/sigorta-kutuphanesi/page.js',
  '/motor': 'src/app/[locale]/motor/[engineCode]/page.js',
};

function fileMtime(relPath) {
  try {
    return fs.statSync(path.join(process.cwd(), relPath)).mtime;
  } catch {
    return null;
  }
}

function pageLastMod(routePath) {
  return fileMtime(PAGE_SOURCE[routePath] || 'src/app/sitemap.js');
}

function buildAlternates(routePath, locales = LOCALES) {
  const languages = {};
  locales.forEach((loc) => {
    languages[loc] = `${BASE_URL}/${loc}${routePath}`;
  });
  const def = locales.includes(DEFAULT_LOCALE) ? DEFAULT_LOCALE : locales[0];
  languages['x-default'] = `${BASE_URL}/${def}${routePath}`;
  return { languages };
}

function expandLocales(routePath, opts = {}) {
  const {
    changeFrequency = 'weekly',
    priority = 0.7,
    lastModified = pageLastMod(routePath),
    locales = LOCALES,
  } = opts;

  return locales.map((locale) => ({
    url: `${BASE_URL}/${locale}${routePath}`,
    lastModified,
    changeFrequency,
    priority,
    alternates: buildAlternates(routePath, locales),
  }));
}

function trEntry(routePath, { changeFrequency = 'weekly', priority = 0.75, lastModified = pageLastMod(routePath) } = {}) {
  return {
    url: `${BASE_URL}/tr${routePath}`,
    lastModified,
    changeFrequency,
    priority,
    alternates: buildAlternates(routePath, ['tr']),
  };
}

function articleFileMtime(slug, locale) {
  const names = locale === 'tr'
    ? [
      `src/content/library/${slug}.mdx`,
      `src/content/faults/${slug}.mdx`,
    ]
    : [
      `src/content/library/${locale}/${slug}.mdx`,
      `src/content/faults/${locale}/${slug}.mdx`,
    ];
  const times = names.map((file) => fileMtime(file)).filter(Boolean).map((date) => date.getTime());
  return times.length ? new Date(Math.max(...times)) : null;
}

function articleLastMod(article, locale) {
  const raw = article.frontmatter?.updated || article.frontmatter?.date;
  const parsed = raw ? new Date(raw) : null;
  const editorial = parsed && !Number.isNaN(parsed.getTime()) ? parsed : null;
  const fileDate = articleFileMtime(article.slug, locale);
  const times = [editorial, fileDate].filter(Boolean).map((date) => date.getTime());
  return times.length ? new Date(Math.max(...times)) : pageLastMod('/kutuphane');
}

export const revalidate = 86400;

let cachedSitemap = null;
let cachedSitemapAt = 0;
const SITEMAP_MEM_TTL_MS = 60 * 60 * 1000;
let contentRepository = null;

export default async function sitemap() {
  const nowMs = Date.now();
  if (cachedSitemap && nowMs - cachedSitemapAt < SITEMAP_MEM_TTL_MS) {
    return cachedSitemap;
  }
  const entries = [];

  LOCALIZED_STATIC_PATHS.forEach((routePath) => {
    const priority = routePath === '' ? 1.0 : 0.85;
    entries.push(...expandLocales(routePath, {
      changeFrequency: 'daily',
      priority,
      lastModified: pageLastMod(routePath),
    }));
  });

  TR_ONLY_STATIC_PATHS.forEach((routePath) => {
    entries.push(trEntry(routePath, {
      changeFrequency: 'weekly',
      priority: 0.8,
      lastModified: pageLastMod(routePath),
    }));
  });

  try {
    getAllArticles()
      .filter((article) => article.type === 'library')
      .forEach((article) => {
        const avail = getAvailableArticleLocales(article.slug);
        if (!avail.length) return;
        const { languages } = buildAlternates(`/kutuphane/makale/${article.slug}`, avail);

        avail.forEach((loc) => {
          entries.push({
            url: `${BASE_URL}/${loc}/kutuphane/makale/${article.slug}`,
            lastModified: articleLastMod(article, loc),
            changeFrequency: 'monthly',
            priority: loc === 'tr' ? 0.7 : 0.75,
            alternates: { languages },
          });
        });
      });
  } catch (e) {
    console.warn('[Sitemap] Kütüphane makaleleri yüklenemedi:', e.message);
  }

  try {
    if (!contentRepository) contentRepository = new MarkdownContentRepository();
    const faults = await contentRepository.getSortedPostsData('tr', 'faults');
    const motorFallback = pageLastMod('/motor');
    SEO_ENGINE_CODES.forEach((engine) => {
      const matches = faults.filter((fault) => faultMatchesEngine(fault, engine));
      if (!matches.length) return;
      entries.push(trEntry(`/motor/${engine}`, {
        changeFrequency: 'monthly',
        priority: 0.8,
        lastModified: latestFaultDate(matches) || motorFallback,
      }));
    });
  } catch (e) {
    console.warn('[Sitemap] Motor merkezleri yüklenemedi:', e.message);
  }

  cachedSitemap = entries;
  cachedSitemapAt = Date.now();
  return entries;
}
