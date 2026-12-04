import { setRequestLocale } from 'next-intl/server';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getArticleFromAnywhere } from '@/lib/mdxUtils';
import MDXRenderer from '@/components/MDXRenderer';
import { buildSEOContract, SITE_URL } from '@/lib/seo/canonical';
import { getBrands, vtSlug } from '@/lib/vehicleTree';

export const revalidate = 86400;

const CALL_PHONE_TEL = 'tel:+905548812021';
const WA_NUMBER = '905548812021';

const UI_LABELS = {
  tr: {
    library: 'Kütüphane',
    riskLevel: 'Risk Seviyesi',
    estimatedTime: 'Tahmini Süre',
    estimatedCost: 'Tahmini Maliyet',
    potentialCauses: 'Olası Nedenler',
    dateLocale: 'tr-TR',
    availableLangs: 'Mevcut Diller',
    authorName: 'Bursalı Oto Servis Teknik Ekibi',
    notFound: 'Makale Bulunamadı | Bursalı Oto Servis',
  },
  en: {
    library: 'Library',
    riskLevel: 'Risk Level',
    estimatedTime: 'Estimated Time',
    estimatedCost: 'Estimated Cost',
    potentialCauses: 'Potential Causes',
    dateLocale: 'en-GB',
    availableLangs: 'Available Languages',
    authorName: 'Bursalı Oto Servis Technical Team',
    notFound: 'Article Not Found | Bursalı Oto Servis',
  },
  ru: {
    library: 'Библиотека',
    riskLevel: 'Уровень риска',
    estimatedTime: 'Срок работ',
    estimatedCost: 'Ориентировочная стоимость',
    potentialCauses: 'Возможные причины',
    dateLocale: 'ru-RU',
    availableLangs: 'Доступные языки',
    authorName: 'Техническая команда Bursalı Oto Servis',
    notFound: 'Статья не найдена | Bursalı Oto Servis',
  },
  uk: {
    library: 'Бібліотека',
    riskLevel: 'Рівень ризику',
    estimatedTime: 'Термін робіт',
    estimatedCost: 'Орієнтовна вартість',
    potentialCauses: 'Можливі причини',
    dateLocale: 'uk-UA',
    availableLangs: 'Доступні мови',
    authorName: 'Технічна команда Bursalı Oto Servis',
    notFound: 'Статтю не знайдено | Bursalı Oto Servis',
  },
  ar: {
    library: 'المكتبة الفنية',
    riskLevel: 'مستوى الخطورة',
    estimatedTime: 'المدة التقديرية',
    estimatedCost: 'التكلفة التقديرية',
    potentialCauses: 'الأسباب المحتملة',
    dateLocale: 'ar-SA',
    availableLangs: 'اللغات المتوفرة',
    authorName: 'الفريق التقني لمركز Bursalı Oto Servis',
    notFound: 'المقالة غير موجودة | بورصالي أوتو',
  },
};

const LANG_NAMES = {
  tr: 'TR',
  en: 'EN',
  ru: 'RU',
  uk: 'UK',
  ar: 'AR',
};

const UNTRANSLATED_NOTICE = {
  en: {
    text: 'This technical guide is currently available in Turkish. For assistance in English regarding this fault, message us directly on WhatsApp.',
    btn: 'Ask in English on WhatsApp',
    waMsg: (t) => `Hello, I am viewing the technical guide "${t}" and would like support in English.`,
  },
  ru: {
    text: 'Это техническое руководство пока опубликовано на турецком языке. Для консультации на русском языке по этой неисправности напишите нам в WhatsApp.',
    btn: 'Написать по-русски в WhatsApp',
    waMsg: (t) => `Здравствуйте! Я открыл техническую статью "${t}" и хочу получить консультацию на русском языке.`,
  },
  uk: {
    text: 'Цей технічний посібник наразі доступний турецькою мовою. Для консультації українською мовою щодо цієї несправності напишіть нам у WhatsApp.',
    btn: 'Написати українською у WhatsApp',
    waMsg: (t) => `Добрий день! Я переглядаю технічну статтю "${t}" і хочу отримати консультацію українською мовою.`,
  },
  ar: {
    text: 'هذا الدليل الفني متاح حالياً باللغة التركية. للحصول على مساعدة باللغة العربية بخصوص هذا العطل، راسلنا مباشرة عبر واتساب.',
    btn: 'راسلنا بالعربية عبر واتساب',
    waMsg: (t) => `مرحباً، أقرأ الدليل الفني "${t}" وأرغب في الحصول على مساعدة باللغة العربية.`,
  },
};

const CALL_CTA_LABELS = {
  tr: {
    heading: 'Aracınızda bu belirti mi var?',
    text: 'Önce marka cihazlarıyla arızayı tespit ediyor, işe başlamadan yazılı teklif veriyoruz.',
    call: 'Hemen Ara',
    whatsapp: 'WhatsApp ile Yaz',
    waMessage: (t) => `Merhaba, "${t}" makalesini okudum; aracımda benzer bir belirti var. Bilgi alabilir miyim?`,
  },
  en: {
    heading: 'Does your car show this symptom?',
    text: 'We diagnose the fault first with brand-specific diagnostic systems and give you a written quote before any work begins.',
    call: 'Call Now',
    whatsapp: 'Message on WhatsApp',
    waMessage: (t) => `Hello, I read the article "${t}" and my car shows a similar symptom. Could I get some information?`,
  },
  ru: {
    heading: 'Есть ли у вашего автомобиля этот признак?',
    text: 'Сначала определяем неисправность на марочном оборудовании и предоставляем письменное предложение до начала работ.',
    call: 'Позвонить',
    whatsapp: 'Написать в WhatsApp',
    waMessage: (t) => `Здравствуйте, я прочитал статью "${t}", и у моего автомобиля похожий признак. Можно получить консультацию?`,
  },
  uk: {
    heading: 'Чи є у вашому автомобілі ця ознака?',
    text: 'Спочатку визначаємо несправність на марочному обладнанні, а до початку робіт надаємо письмову пропозицію.',
    call: 'Зателефонувати',
    whatsapp: 'Написати у WhatsApp',
    waMessage: (t) => `Добрий день, я прочитав статтю "${t}", і в моєму автомобілі схожа ознака. Чи можна отримати консультацію?`,
  },
  ar: {
    heading: 'هل تلاحظ هذه الأعراض في سيارتك؟',
    text: 'نشخّص العطل أولاً بأجهزة الفحص المخصصة لكل علامة ونقدّم عرض سعر مكتوباً قبل بدء أي عمل.',
    call: 'اتصل الآن',
    whatsapp: 'راسلنا عبر واتساب',
    waMessage: (t) => `مرحباً، قرأت مقالة "${t}" وتظهر في سيارتي علامة مشابهة. هل يمكنني الحصول على استشارة؟`,
  },
};

// Marka etiketinden kütüphane marka slug'ına eşleme takma adları
const BRAND_ALIASES = { mercedes: 'mercedes-benz' };

// Açıklamada kullanılmayacak iddia kalıpları (garanti, orijinal parça, yetkili servis, premium, yapay zeka, fiyat/süre)
const UNSAFE_CLAIM_RE = /garanti|orijinal|yetkili|premium|yapay zeka|fiyat|maliyet|\bsüre|\bTL\b|₺|€|\$/i;

// Marka etiketini gerçek marka slug'ına eşler; birleşik/genel etiketler kütüphane ana sayfasına gider.
async function resolveBrandHref(locale, brand) {
  const base = `/${locale}/kutuphane`;
  if (!brand || brand.includes('/')) return base;
  const slug = vtSlug(brand);
  const mapped = BRAND_ALIASES[slug] || slug;
  const brands = await getBrands();
  return brands.some((b) => b.slug === mapped) ? `${base}/${mapped}` : base;
}

function cutAtWord(str, maxLen) {
  if (str.length <= maxLen) return str;
  const cut = str.slice(0, maxLen);
  const idx = cut.lastIndexOf(' ');
  return (idx > 0 ? cut.slice(0, idx) : cut).trim();
}

function cleanMdxText(md) {
  return (md || '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/^\s{0,3}(#{1,6}|>|[-*+]|\d+\.)\s+/gm, '')
    .replace(/[*_`~]+/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function buildArticleDescription(frontmatter, content, title) {
  const explicit = (frontmatter.description || frontmatter.excerpt || '').toString().trim();
  if (explicit) return cutAtWord(explicit, 155);

  const sentences = cleanMdxText(content)
    .split(/(?<=[.!?])\s+/)
    .filter((s) => s.length > 0 && !UNSAFE_CLAIM_RE.test(s));

  let text = '';
  for (const s of sentences) {
    const next = text ? `${text} ${s}` : s;
    if (next.length > 155) break;
    text = next;
  }
  if (!text && sentences.length > 0) text = sentences[0];
  text = cutAtWord(text, 155);

  if (text.length < 70) {
    text = cutAtWord(`${title} hakkında arıza belirtileri, olası nedenler ve onarım yaklaşımı.`, 155);
  }
  return text;
}

export async function generateMetadata({ params }) {
  const { locale, slug } = await params;
  const ui = UI_LABELS[locale] || UI_LABELS.tr;
  const article = getArticleFromAnywhere(slug, locale);

  if (!article) {
    return { title: ui.notFound };
  }

  const { title } = article.frontmatter;
  const pageTitle = `${title} | Bursalı Oto Servis`;
  const isTranslated = Boolean(article.isTranslated);

  return buildSEOContract({
    locale,
    path: `/kutuphane/makale/${slug}`,
    title: pageTitle,
    description: buildArticleDescription(article.frontmatter, article.content, title),
    availableLocales: article.availableLocales,
    noindex: !isTranslated,
    canonicalOverride: isTranslated ? null : `${SITE_URL}/tr/kutuphane/makale/${slug}`,
  });
}

export default async function ArticlePage({ params }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const ui = UI_LABELS[locale] || UI_LABELS.tr;
  const article = getArticleFromAnywhere(slug, locale);

  if (!article) {
    notFound();
  }

  const { title, date, updated, brand, model, riskLevel, estimatedTime, estimatedCost, potentialCauses } = article.frontmatter;
  const brandHref = await resolveBrandHref(locale, brand);
  const availableLocales = article.availableLocales || ['tr'];
  const untranslated = !article.isTranslated ? UNTRANSLATED_NOTICE[locale] : null;

  const toIsoDate = (val) => {
    if (!val) return null;
    const d = new Date(val);
    return Number.isNaN(d.getTime()) ? null : d.toISOString().split('T')[0];
  };
  const publishedIso = toIsoDate(date);
  const modifiedIso = toIsoDate(updated) || publishedIso;
  const canonicalPathLocale = article.isTranslated ? locale : 'tr';
  const articleUrl = `${SITE_URL}/${canonicalPathLocale}/kutuphane/makale/${slug}`;
  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: title,
    description: buildArticleDescription(article.frontmatter, article.content, title),
    inLanguage: article.isTranslated ? locale : 'tr',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': articleUrl,
    },
    author: {
      '@type': 'Organization',
      name: 'Bursalı Oto Servis Teknik Ekibi',
      url: `${SITE_URL}/tr/hakkimizda`,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Bursalı Oto Servis',
      url: SITE_URL,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/bg.webp`,
      },
    },
    ...(publishedIso ? { datePublished: publishedIso } : {}),
    ...(modifiedIso ? { dateModified: modifiedIso } : {}),
    ...(brand ? { about: { '@type': 'Thing', name: model ? `${brand} ${model}` : brand } } : {}),
  };

  return (
    <main className="min-h-screen pt-[120px] pb-24 bg-gradient-to-b from-dark-900 to-black">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <div className="container-custom max-w-4xl mx-auto">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-400 mb-6 overflow-x-auto whitespace-nowrap pb-2">
          <Link href={`/${locale}/kutuphane`} className="hover:text-accent-gold transition-colors">{ui.library}</Link>
          <span>/</span>
          {brand && (
            <>
              <Link href={brandHref} className="hover:text-accent-gold transition-colors">
                {brand}
              </Link>
              <span>/</span>
            </>
          )}
          <span className="text-white font-medium truncate">{title}</span>
        </div>

        {/* Language switcher for translated articles */}
        {availableLocales.length > 1 && (
          <div className="flex flex-wrap items-center gap-2 mb-6 text-xs">
            <span className="text-gray-400 uppercase tracking-wider">{ui.availableLangs}:</span>
            {availableLocales.map((loc) => (
              <Link
                key={loc}
                href={`/${loc}/kutuphane/makale/${slug}`}
                className={`px-3 py-1 rounded-full border transition-colors ${
                  loc === locale
                    ? 'bg-accent-gold text-dark-900 border-accent-gold font-bold'
                    : 'bg-white/5 text-gray-300 border-white/15 hover:border-accent-gold/50'
                }`}
              >
                {LANG_NAMES[loc] || loc.toUpperCase()}
              </Link>
            ))}
          </div>
        )}

        {/* Untranslated fallback notice */}
        {untranslated && (
          <div className="mb-8 p-5 rounded-2xl bg-amber-500/10 border border-amber-400/30 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <p className="text-sm text-amber-100 leading-relaxed m-0">{untranslated.text}</p>
            <a
              href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(untranslated.waMsg(title || slug))}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center shrink-0 px-5 py-2.5 bg-[#25D366] text-white text-sm font-bold rounded-full hover:opacity-90 transition-opacity"
            >
              {untranslated.btn}
            </a>
          </div>
        )}

        {/* Article Header */}
        <header className="mb-12">
          <div className="flex flex-wrap items-center gap-3 mb-6">
            {brand && (
              <span className="px-4 py-1.5 bg-accent-gold/10 text-accent-gold text-sm font-semibold rounded-full border border-accent-gold/20">
                {brand}
              </span>
            )}
            {model && (
              <span className="px-4 py-1.5 bg-white/10 text-white text-sm font-medium rounded-full border border-white/20">
                {model}
              </span>
            )}
            {date && (
              <span className="text-gray-500 text-sm flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                {new Date(date).toLocaleDateString(ui.dateLocale)}
              </span>
            )}
            <span className="text-gray-400 text-sm flex items-center gap-2">
              <svg className="w-4 h-4 text-accent-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
              {ui.authorName}
            </span>
          </div>

          <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-8">
            {title}
          </h1>

          {/* Metadata Grid */}
          {(riskLevel || estimatedTime || estimatedCost || potentialCauses) && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 bg-white/5 border border-white/10 rounded-2xl">
              {riskLevel && (
                <div>
                  <span className="block text-gray-500 text-xs uppercase tracking-wider font-semibold mb-1">{ui.riskLevel}</span>
                  <span className={`font-medium ${riskLevel.toLowerCase().includes('yüksek') || riskLevel.toLowerCase().includes('high') ? 'text-red-400' : riskLevel.toLowerCase().includes('orta') || riskLevel.toLowerCase().includes('medium') ? 'text-yellow-400' : 'text-green-400'}`}>
                    {riskLevel}
                  </span>
                </div>
              )}
              {estimatedTime && (
                <div>
                  <span className="block text-gray-500 text-xs uppercase tracking-wider font-semibold mb-1">{ui.estimatedTime}</span>
                  <span className="text-white font-medium">{estimatedTime}</span>
                </div>
              )}
              {estimatedCost && (
                <div>
                  <span className="block text-gray-500 text-xs uppercase tracking-wider font-semibold mb-1">{ui.estimatedCost}</span>
                  <span className="text-white font-medium">{estimatedCost}</span>
                </div>
              )}
              {potentialCauses && (
                <div className="col-span-2 md:col-span-1">
                  <span className="block text-gray-500 text-xs uppercase tracking-wider font-semibold mb-1">{ui.potentialCauses}</span>
                  <span className="text-gray-300 text-sm line-clamp-2" title={potentialCauses}>{potentialCauses}</span>
                </div>
              )}
            </div>
          )}
        </header>

        {/* MDX Content */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 md:p-10 shadow-2xl">
          <MDXRenderer content={article.content} />
        </div>

        {/* Call-to-action */}
        <section className="mt-12 text-center p-8 md:p-10 bg-gradient-to-r from-dark-800 to-dark-900 border border-white/10 rounded-2xl">
          {(() => {
            const cta = CALL_CTA_LABELS[locale] || CALL_CTA_LABELS.tr;
            const waHref = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(cta.waMessage(title || slug))}`;
            return (
              <>
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">{cta.heading}</h2>
                <p className="text-gray-400 mb-8 max-w-xl mx-auto">{cta.text}</p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <a href={CALL_PHONE_TEL} className="inline-flex items-center justify-center w-full sm:w-auto px-8 py-4 bg-accent-gold text-dark-900 font-bold rounded-full hover:bg-white transition-all duration-300">
                    {cta.call}
                  </a>
                  <a href={waHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center w-full sm:w-auto px-8 py-4 bg-[#25D366] text-white font-bold rounded-full hover:opacity-90 transition-all duration-300">
                    {cta.whatsapp}
                  </a>
                </div>
              </>
            );
          })()}
        </section>
      </div>
    </main>
  );
}
