import { getBrands, getModels, vtSlug } from '@/lib/vehicleTree';
import { getAllArticles, getAvailableArticleLocales } from '@/lib/mdxUtils';
import { SEO_PRIORITY } from '@/data/seo-oncelik';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.bursaliotoservis.com';
const LOCALES = ['tr', 'en', 'ru', 'uk', 'ar'];
const DEFAULT_LOCALE = 'tr';

// Tam 5 dilde yayında olan sayfalar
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

// Yalnızca Türkçe gövdeli statik sayfalar (/arac-katalogu 301 yönlendirmeli olduğu için hariç)
const TR_ONLY_STATIC_PATHS = [
  '/kutuphane',
  '/sigorta-kutuphanesi',
  '/vip-filo-gece-bakimi',
];

const SEO_BRAND_SLUGS = [
  'bmw', 'mercedes', 'audi', 'porsche',
  'volkswagen', 'land-rover', 'volvo', 'range-rover', 'mini', 'skoda', 'seat',
];

const SEO_DISTRICTS = [
  'fethiye', 'gocek', 'oludeniz', 'dalaman', 'kas', 'kalkan', 'seydikemer', 'ortaca', 'koycegiz',
];

const SEO_ENGINE_CODES = [
  'ea888', 'ea211', 'b48', 'b58', 'n20', 'om651', 'om654', 'm271', 'm274',
];

function buildAlternates(path, locales = LOCALES) {
  const languages = {};
  locales.forEach((loc) => {
    languages[loc] = `${BASE_URL}/${loc}${path}`;
  });
  const def = locales.includes(DEFAULT_LOCALE) ? DEFAULT_LOCALE : locales[0];
  languages['x-default'] = `${BASE_URL}/${def}${path}`;
  return { languages };
}

function expandLocales(path, opts = {}) {
  const {
    changeFrequency = 'weekly',
    priority = 0.7,
    lastModified = new Date(),
  } = opts;

  return LOCALES.map((locale) => ({
    url: `${BASE_URL}/${locale}${path}`,
    lastModified: lastModified instanceof Date ? lastModified : new Date(lastModified),
    changeFrequency,
    priority,
    alternates: buildAlternates(path, LOCALES),
  }));
}

function trEntry(path, { changeFrequency = 'weekly', priority = 0.75, lastModified = new Date() } = {}) {
  return {
    url: `${BASE_URL}/tr${path}`,
    lastModified: lastModified instanceof Date ? lastModified : new Date(lastModified),
    changeFrequency,
    priority,
  };
}

export const revalidate = 86400; // 24 hours ISR

let cachedSitemap = null;
let cachedSitemapAt = 0;
const SITEMAP_MEM_TTL_MS = 60 * 60 * 1000;

export default async function sitemap() {
  const nowMs = Date.now();
  if (cachedSitemap && nowMs - cachedSitemapAt < SITEMAP_MEM_TTL_MS) {
    return cachedSitemap;
  }
  const now = new Date();
  const entries = [];

  // 1) Tam 5 dilde yayınlanan ana & hizmet sayfaları
  LOCALIZED_STATIC_PATHS.forEach((path) => {
    const priority = path === '' ? 1.0 : 0.85;
    entries.push(...expandLocales(path, { changeFrequency: 'daily', priority, lastModified: now }));
  });

  // 1b) Türkçe gövdeli statik sayfalar
  TR_ONLY_STATIC_PATHS.forEach((path) => {
    entries.push(trEntry(path, { changeFrequency: 'weekly', priority: 0.8, lastModified: now }));
  });

  // 2) Programatik SEO sayfaları (gövdeler Türkçe olduğu için yalnız /tr/)
  SEO_BRAND_SLUGS.forEach((brand) => {
    entries.push(
      trEntry(`/hizmetler/${brand}-otomatik-sanziman-tamiri-fethiye`, {
        changeFrequency: 'weekly',
        priority: 0.85,
        lastModified: now,
      })
    );
    entries.push(
      trEntry(`/marka/${brand}`, {
        changeFrequency: 'weekly',
        priority: 0.9,
        lastModified: now,
      })
    );

    SEO_DISTRICTS.forEach((district) => {
      const s1 = `${brand}-servisi-${district}`;
      if (SEO_PRIORITY.isTier1(s1)) {
        entries.push(trEntry(`/bolge/${s1}`, { changeFrequency: 'monthly', priority: 0.8, lastModified: now }));
      }
      const s2 = `${brand}-tamiri-${district}`;
      if (SEO_PRIORITY.isTier1(s2)) {
        entries.push(trEntry(`/bolge/${s2}`, { changeFrequency: 'monthly', priority: 0.7, lastModified: now }));
      }
    });
  });

  // 3) Kütüphane marka/model sayfaları (yalnız /tr/)
  try {
    const brands = await getBrands();
    for (const brand of brands) {
      entries.push(trEntry(`/kutuphane/${brand.slug}`, { changeFrequency: 'weekly', priority: 0.8, lastModified: now }));

      const seen = new Set();
      const models = await getModels(brand.slug);
      models
        .filter((m) => m.generationCount > 0)
        .forEach((m) => {
          const modelSlug = vtSlug(m.name);
          if (!modelSlug || seen.has(modelSlug)) return;
          seen.add(modelSlug);
          entries.push(trEntry(`/kutuphane/${brand.slug}/${modelSlug}`, { changeFrequency: 'weekly', priority: 0.75, lastModified: now }));
        });
    }
  } catch (e) {
    console.warn('[Sitemap] Kütüphane verisi yüklenemedi:', e.message);
  }

  // 4) Kütüphane makaleleri (yalnız gerçekten çevrilmiş diller eklenir)
  try {
    getAllArticles()
      .filter((a) => a.type === 'library')
      .forEach((a) => {
        const raw = a.frontmatter?.updated || a.frontmatter?.date;
        const parsed = raw ? new Date(raw) : now;
        const lastMod = Number.isNaN(parsed.getTime()) ? now : parsed;
        const avail = getAvailableArticleLocales(a.slug);
        const { languages } = buildAlternates(`/kutuphane/makale/${a.slug}`, avail);

        avail.forEach((loc) => {
          entries.push({
            url: `${BASE_URL}/${loc}/kutuphane/makale/${a.slug}`,
            lastModified: lastMod,
            changeFrequency: 'monthly',
            priority: loc === 'tr' ? 0.7 : 0.75,
            alternates: { languages },
          });
        });
      });
  } catch (e) {
    console.warn('[Sitemap] Kütüphane makaleleri yüklenemedi:', e.message);
  }

  // 5) Motor kodları (yalnız /tr/)
  SEO_ENGINE_CODES.forEach((engine) => {
    entries.push(trEntry(`/motor/${engine}`, { changeFrequency: 'monthly', priority: 0.8, lastModified: now }));
  });

  cachedSitemap = entries;
  cachedSitemapAt = Date.now();
  return entries;
}
