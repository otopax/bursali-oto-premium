const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.bursaliotoservis.com';
const LOCALES = ['tr', 'en', 'ru', 'uk', 'ar'];
const DEFAULT_LOCALE = 'tr';

export function buildCanonical(locale, path = '', availableLocales = LOCALES) {
  const normalizedPath = path.startsWith('/') || path === '' ? path : `/${path}`;
  const activeLocales = Array.isArray(availableLocales) && availableLocales.length > 0 ? availableLocales : LOCALES;
  const languages = {};

  activeLocales.forEach((loc) => {
    languages[loc] = `${SITE_URL}/${loc}${normalizedPath}`;
  });
  const defaultLoc = activeLocales.includes(DEFAULT_LOCALE) ? DEFAULT_LOCALE : activeLocales[0];
  languages['x-default'] = `${SITE_URL}/${defaultLoc}${normalizedPath}`;

  return {
    canonical: `${SITE_URL}/${locale}${normalizedPath}`,
    languages,
  };
}

/**
 * Title length cap for <title> and og:title.
 * 60 cut authored service titles mid-phrase (dropped "Fethiye", left a dangling
 * "&" or "in" before the brand suffix). 75 keeps the authored titles intact;
 * the longest static title in the repo is 72 characters. Anything longer drops a whole
 * " | " clause before chopping words, and never ends on a dangling connector.
 */
export const TITLE_MAX_LENGTH = 75;

const DANGLING_WORDS = new Set([
  '&', 'and', 'in', 've', 'ile', 'и', 'та', 'у', 'в', 'для',
  'في', 'for', 'of', 'the', 'a', 'an', 'to', '|', '-', '—',
]);

export function limitTitle(title, maxLen = TITLE_MAX_LENGTH) {
  if (!title || title.length <= maxLen) return title;

  const parts = title.split(' | ');
  if (parts.length > 1) {
    const brand = parts[parts.length - 1];
    const clauses = parts.slice(0, -1);
    const brandSuffix = ` | ${brand}`;

    if (brandSuffix.length >= maxLen - 10) {
      return truncateWords(title, maxLen);
    }

    while (clauses.length > 1 && (clauses.join(' | ') + brandSuffix).length > maxLen) {
      clauses.pop();
    }

    const mainTitle = clauses.join(' | ');
    if ((mainTitle + brandSuffix).length <= maxLen) {
      return `${mainTitle}${brandSuffix}`;
    }

    const allowedMainLen = maxLen - brandSuffix.length;
    return `${truncateWords(mainTitle, allowedMainLen)}${brandSuffix}`;
  }

  return truncateWords(title, maxLen);
}

function truncateWords(str, maxLen) {
  if (str.length <= maxLen) return str;
  const words = str.split(' ');
  const kept = [];
  for (const word of words) {
    const candidate = kept.length ? `${kept.join(' ')} ${word}` : word;
    if (candidate.length > maxLen) break;
    kept.push(word);
  }
  while (kept.length > 1 && DANGLING_WORDS.has(kept[kept.length - 1])) {
    kept.pop();
  }
  const result = kept.join(' ');
  return result || str.substring(0, maxLen);
}

export function buildSEOContract({
  locale,
  path,
  title,
  description,
  image = `${SITE_URL}/bg.webp`,
  availableLocales = LOCALES,
  noindex = false,
  canonicalOverride = null,
}) {
  const canonical = buildCanonical(locale, path, availableLocales);
  const canonicalUrl = canonicalOverride || canonical.canonical;
  const formattedTitle = limitTitle(title);

  const ogLocaleMap = {
    tr: 'tr_TR',
    en: 'en_GB',
    ru: 'ru_RU',
    uk: 'uk_UA',
    ar: 'ar_SA',
  };

  // Başlıkta marka adı zaten varsa layout şablonunun ikinci kez eklemesini engelle
  const hasBrand = /bursal|بورصالي/i.test(formattedTitle || '');

  // noindex URLs must not be hreflang targets. Omit languages on the noindex
  // response itself; callers pass only indexable locales in availableLocales.
  const alternates = { canonical: canonicalUrl };
  if (!noindex) {
    alternates.languages = canonical.languages;
  }

  return {
    title: hasBrand ? { absolute: formattedTitle } : formattedTitle,
    description,
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
    alternates,
    openGraph: {
      title: formattedTitle,
      description,
      url: canonicalUrl,
      siteName: 'Bursalı Oto Servis',
      locale: ogLocaleMap[locale] || 'tr_TR',
      type: 'website',
      images: [{ url: image, width: 1200, height: 630, alt: formattedTitle }],
    },
    twitter: {
      card: 'summary_large_image',
      title: formattedTitle,
      description,
      images: [image],
    },
  };
}

export { SITE_URL, LOCALES, DEFAULT_LOCALE };
