import { prisma } from '@/lib/prisma';
import { getBrands, getModels, vtSlug } from '@/lib/vehicleTree';
import { getAllArticles, getAvailableArticleLocales } from '@/lib/mdxUtils';
import { SEO_PRIORITY } from '@/data/seo-oncelik';

/**
 * Kurumsal Dinamik Sitemap Generator
 * - 5 dil (tr, en, ru, uk, ar) × tüm public sayfalar
 * - Dinamik sayfalar: blog, katalog, arac-katalogu, sigorta-kutuphanesi, bilgi-bankasi
 * - Maximum 10,000 URL emniyet sınırı (Next.js sitemap 50,000 limit koruması)
 */

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.bursaliotoservis.com';
const LOCALES = ['tr', 'en', 'ru', 'uk', 'ar'];
const DEFAULT_LOCALE = 'tr';

const STATIC_PATHS = [
  '', // ana sayfa
  '/arac-katalogu',
  '/sigorta-kutuphanesi',
  '/kutuphane',
  // SEO landing pages
  '/fethiye-7-24-oto-cekici',
  '/english-speaking-mechanic',
  '/fethiye-bmw-servisi',
  '/fethiye-mercedes-servisi',
  '/porsche-mercedes-ozel-servis',
  '/otomatik-sanziman-tamiri',
  '/seffaf-fiyatlandirma',
  '/vip-filo-gece-bakimi',
  '/hakkimizda',
];

// Programmatic SEO — marka bazlı service pages
const SEO_BRAND_SLUGS = [
  'bmw', 'mercedes', 'audi', 'porsche',
  'volkswagen', 'land-rover', 'volvo', 'range-rover', 'mini', 'skoda', 'seat'
];

// Yerel SEO (Bölgeler)
const SEO_DISTRICTS = [
  'fethiye', 'gocek', 'oludeniz', 'dalaman', 'kas', 'kalkan', 'seydikemer', 'ortaca', 'koycegiz'
];

// Popüler Motor Kodları
const SEO_ENGINE_CODES = [
  'ea888', 'ea211', 'b48', 'b58', 'n20', 'om651', 'om654', 'm271', 'm274'
];

function buildAlternates(path) {
  const languages = {};
  LOCALES.forEach((loc) => {
    languages[loc] = `${BASE_URL}/${loc}${path}`;
  });
  languages['x-default'] = `${BASE_URL}/${DEFAULT_LOCALE}${path}`;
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
    alternates: buildAlternates(path),
  }));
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

  // 1) Statik public sayfalar × 5 dil
  STATIC_PATHS.forEach((path) => {
    const priority = path === '' ? 1.0 : 0.8;
    entries.push(...expandLocales(path, { changeFrequency: 'daily', priority, lastModified: now }));
  });

  // 2) Programmatic SEO brand pages × 5 dil
  SEO_BRAND_SLUGS.forEach((brand) => {
    entries.push(...expandLocales(`/hizmetler/${brand}-otomatik-sanziman-tamiri-fethiye`, {
      changeFrequency: 'weekly',
      priority: 0.85,
      lastModified: now,
    }));

    entries.push(...expandLocales(`/marka/${brand}`, {
      changeFrequency: 'weekly',
      priority: 0.95,
      lastModified: now,
    }));

    SEO_DISTRICTS.forEach((district) => {
      const s1 = `${brand}-servisi-${district}`;
      if (SEO_PRIORITY.isTier1(s1)) {
        entries.push(...expandLocales(`/bolge/${s1}`, {
          changeFrequency: 'monthly',
          priority: 0.8,
          lastModified: now,
        }));
      }
      const s2 = `${brand}-tamiri-${district}`;
      if (SEO_PRIORITY.isTier1(s2)) {
        entries.push(...expandLocales(`/bolge/${s2}`, {
          changeFrequency: 'monthly',
          priority: 0.7,
          lastModified: now,
        }));
      }
    });
  });

  // 3) Blog yazıları: src/content/blog klasörü yok; /blog/<slug> sayfaları 404 verdiği için sitemap'e eklenmez.

  // 4) Kütüphane marka/model sayfaları (kaynak: vehicleTree, sayfanın kullandığı veri).
  // Yalnızca nesil verisi olan modeller: boş modeller sayfada "bulunamadı" gösterir, eklenmez.
  // arac-katalogu adresleri eklenmez; next.config yönlendirmesi kütüphane adreslerine gider.
  try {
    const brands = await getBrands();
    for (const brand of brands) {
      entries.push(...expandLocales(`/kutuphane/${brand.slug}`, { changeFrequency: 'weekly', priority: 0.8, lastModified: now }));

      const seen = new Set();
      const models = await getModels(brand.slug);
      models
        .filter((m) => m.generationCount > 0)
        .forEach((m) => {
          const modelSlug = vtSlug(m.name);
          if (!modelSlug || seen.has(modelSlug)) return;
          seen.add(modelSlug);
          entries.push(...expandLocales(`/kutuphane/${brand.slug}/${modelSlug}`, { changeFrequency: 'weekly', priority: 0.75, lastModified: now }));
        });
    }
  } catch (e) {
    console.warn('[Sitemap] Kütüphane verisi yüklenemedi:', e.message);
  }

  // 4b) Kütüphane makaleleri (çevrilmiş diller dahil; yalnızca mevcut dil dosyaları eklenir)
  try {
    getAllArticles()
      .filter((a) => a.type === 'library')
      .forEach((a) => {
        const raw = a.frontmatter?.updated || a.frontmatter?.date;
        const parsed = raw ? new Date(raw) : now;
        const lastMod = Number.isNaN(parsed.getTime()) ? now : parsed;
        const avail = getAvailableArticleLocales(a.slug);
        const langs = {};
        avail.forEach((loc) => {
          langs[loc] = `${BASE_URL}/${loc}/kutuphane/makale/${a.slug}`;
        });
        langs['x-default'] = `${BASE_URL}/${avail.includes('tr') ? 'tr' : avail[0]}/kutuphane/makale/${a.slug}`;

        avail.forEach((loc) => {
          entries.push({
            url: `${BASE_URL}/${loc}/kutuphane/makale/${a.slug}`,
            lastModified: lastMod,
            changeFrequency: 'monthly',
            priority: loc === 'tr' ? 0.7 : 0.75,
            alternates: { languages: langs },
          });
        });
      });
  } catch (e) {
    console.warn('[Sitemap] Kütüphane makaleleri yüklenemedi:', e.message);
  }

  // 5) Motor Kodları
  SEO_ENGINE_CODES.forEach((engine) => {
    entries.push(...expandLocales(`/motor/${engine}`, {
      changeFrequency: 'monthly',
      priority: 0.85,
      lastModified: now,
    }));
  });

  cachedSitemap = entries;
  cachedSitemapAt = Date.now();
  return entries;
}
