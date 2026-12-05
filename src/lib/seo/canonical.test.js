import { describe, expect, it } from 'vitest';
import { buildSEOContract, limitTitle } from './canonical';

/**
 * Authored <title> strings for the pages the SEO audit flagged, plus the
 * other service pages checked in the same pass. buildSEOContract is what
 * generateMetadata returns for <title> and og:title.
 */
const AUDITED_TITLES = {
  '/english-speaking-mechanic': {
    tr: 'İngilizce Konuşan Oto Tamir Servisi Fethiye | Bursalı Oto',
    en: 'English Speaking Auto Mechanic in Fethiye | Bursali Auto Repair',
    ru: 'Англоговорящий автомеханик в Фетхие | Bursali Auto Repair',
    uk: 'Англомовний автомеханік у Фетхіє | Bursali Auto Repair',
    ar: 'ميكانيكي يتحدث الإنجليزية في فتحية | Bursali Auto Repair',
  },
  '/fethiye-bmw-servisi': {
    tr: 'Fethiye BMW Özel Servisi | BMW ISTA Teşhis & Bakım | Bursalı Oto',
    en: 'Fethiye BMW Specialist Service | ISTA Diagnostics | Bursali Oto',
    ru: 'Спецсервис BMW в Фетхие | Диагностика ISTA | Bursalı Oto',
    uk: 'Спецсервіс BMW у Фетхіє | Діагностика ISTA | Bursalı Oto',
    ar: 'صيانة BMW في فتحية | فحص BMW ISTA | بورصالي أوتو',
  },
  '/otomatik-sanziman-tamiri': {
    tr: 'Fethiye Otomatik Şanzıman | Yazılı Teklif & Adaptasyon | Bursalı Oto',
    en: 'Fethiye Automatic Gearbox Service | Written Quote | Bursali Oto',
    ru: 'Сервис АКПП в Фетхие | Диагностика и адаптация | Bursalı Oto',
    uk: 'Сервіс АКПП у Фетхіє | Діагностика та адаптація | Bursalı Oto',
    ar: 'صيانة ناقل الحركة الأوتوماتيكي في فتحية | عرض مكتوب | بورصالي أوتو',
  },
  '/fethiye-mercedes-servisi': {
    tr: 'Fethiye Mercedes Özel Servisi | XENTRY Teşhis & Bakım | Bursalı Oto',
    en: 'Fethiye Mercedes-Benz Specialist | XENTRY Diagnostics | Bursali Oto',
    ru: 'Спецсервис Mercedes в Фетхие | Диагностика XENTRY | Bursalı Oto',
    uk: 'Спецсервіс Mercedes у Фетхіє | Діагностика XENTRY | Bursalı Oto',
    ar: 'صيانة مرسيدس في فتحية | فحص XENTRY | بورصالي أوتو',
  },
  '/porsche-mercedes-ozel-servis': {
    tr: 'Porsche, Mercedes, BMW, Audi Özel Servis Fethiye | Bursalı Oto',
    en: 'Porsche, Mercedes, BMW, Audi Specialist Fethiye | Bursali Oto',
    ru: 'Сервис Porsche, Mercedes, BMW, Audi в Фетхие | Bursalı Oto',
    uk: 'Сервіс Porsche, Mercedes, BMW, Audi у Фетхіє | Bursalı Oto',
    ar: 'صيانة بورش ومرسيدس وبي إم دبليو وآودي في فتحية | بورصالي أوتو',
  },
  '/fethiye-7-24-oto-cekici': {
    tr: '7/24 Fethiye Oto Çekici ve Yol Yardım | Bursalı Oto Servis',
    en: '24/7 Fethiye Tow Truck & Roadside Assistance | Bursali Oto',
    ru: 'Эвакуатор 24/7 Фетхие и помощь на дороге | Bursalı Oto',
    uk: 'Евакуатор 24/7 Фетхіє та допомога на дорозі | Bursalı Oto',
    ar: 'سطحة 24/7 في فتحية والمساعدة على الطريق | بورصالي أوتو',
  },
  '/gocek-cekici': {
    tr: 'Göcek 7/24 Oto Çekici & Yol Yardım | Bursalı Oto Servis',
    en: 'Göcek 24/7 Tow Truck & Roadside Assistance | Bursali Oto',
    ru: 'Эвакуатор 24/7 Гёчек и Даламан | Bursalı Oto Servis',
    uk: 'Евакуатор 24/7 Гечек та Даламан | Bursalı Oto Servis',
    ar: 'سطحة 24/7 في غوجيك ودالامان | بورصالي أوتو',
  },
  '/kalkan-kas-yol-yardim': {
    tr: 'Kalkan & Kaş 7/24 Oto Çekici & Yol Yardım | Bursalı Oto',
    en: 'Kalkan & Kaş 24/7 Car Towing & Roadside Help | Bursali Oto',
    ru: 'Эвакуатор 24/7 Калкан и Каш | Bursalı Oto Servis',
    uk: 'Евакуатор 24/7 Калкан та Каш | Bursalı Oto Servis',
    ar: 'سطحة 24/7 في كالكان وكاش | بورصالي أوتو',
  },
  '/oludeniz-yol-yardim': {
    tr: 'Ölüdeniz 7/24 Oto Çekici & Yol Yardım | Bursalı Oto',
    en: 'Ölüdeniz 24/7 Car Towing & Roadside Assistance | Bursali Oto',
    ru: 'Эвакуатор 24/7 Олюдениз и Хисароню | Bursalı Oto',
    uk: 'Евакуатор 24/7 Олюденіз та Хісароню | Bursalı Oto',
    ar: 'سطحة 24/7 في أولودينيز وهيسارونو | بورصالي أوتو',
  },
  '/hakkimizda': {
    tr: 'Hakkımızda | Bursalı Oto Servis Fethiye',
    en: 'About Us | Bursali Auto Repair Fethiye',
    ru: 'О нас | Bursalı Oto Servis Фетхие',
    uk: 'Про нас | Bursalı Oto Servis Фетхіє',
    ar: 'من نحن | بورصالي أوتو سيرفس فتحية',
  },
  '/seffaf-fiyatlandirma': {
    tr: 'Şeffaf Fiyatlandırma Politikası | Bursalı Oto Servis Fethiye',
    en: 'Transparent Pricing Policy | Bursali Auto Repair Fethiye',
    ru: 'Прозрачная политика цен | Bursalı Oto Servis Фетхие',
    uk: 'Прозора політика цін | Bursalı Oto Servis Фетхіє',
    ar: 'سياسة التسعير الشفافة | بورصالي أوتو سيرفس فتحية',
  },
};

function renderedTitle(meta) {
  return typeof meta.title === 'string' ? meta.title : meta.title.absolute;
}

describe('service page titles', () => {
  for (const [path, locales] of Object.entries(AUDITED_TITLES)) {
    for (const [locale, title] of Object.entries(locales)) {
      it(`${locale}${path} keeps the full title in title and og:title`, () => {
        const meta = buildSEOContract({ locale, path, title, description: 'desc' });
        expect(limitTitle(title)).toBe(title);
        expect(renderedTitle(meta)).toBe(title);
        expect(meta.openGraph.title).toBe(title);
        expect(meta.twitter.title).toBe(title);
        expect(title.endsWith(' &')).toBe(false);
        expect(title.endsWith(' in')).toBe(false);
      });
    }
  }

  it('keeps the longest static library title intact', () => {
    const title = 'Sigorta Kutusu ve Röle Şemaları Kütüphanesi | Bursalı Oto Servis Fethiye';
    expect(title.length).toBe(72);
    expect(limitTitle(title)).toBe(title);
  });

  it('drops a whole clause instead of leaving a dangling ampersand', () => {
    const source = 'Fethiye BMW Özel Servisi | BMW ISTA Teşhis & Bakım Uzun Ek Başlık | Bursalı Oto';
    const out = limitTitle(source, 60);
    expect(out).toBe('Fethiye BMW Özel Servisi | Bursalı Oto');
    expect(out.includes('& |')).toBe(false);
  });

  it('sets og:image width and height and skips hreflang on noindex pages', () => {
    const indexed = buildSEOContract({
      locale: 'tr',
      path: '/kutuphane',
      title: 'Kütüphane | Bursalı Oto Servis',
      description: 'desc',
      availableLocales: ['tr'],
    });
    expect(indexed.openGraph.images[0].width).toBe(1200);
    expect(indexed.openGraph.images[0].height).toBe(630);
    expect(indexed.alternates.languages.tr).toContain('/tr/kutuphane');
    expect(indexed.alternates.languages.en).toBeUndefined();

    const hidden = buildSEOContract({
      locale: 'en',
      path: '/kutuphane',
      title: 'Library | Bursalı Oto Servis',
      description: 'desc',
      availableLocales: ['tr'],
      noindex: true,
    });
    expect(hidden.robots.index).toBe(false);
    expect(hidden.alternates.languages).toBeUndefined();
    expect(hidden.openGraph.images[0].width).toBe(1200);
    expect(hidden.openGraph.images[0].height).toBe(630);
  });

  it('does not end a chopped title on a dangling connector', () => {
    const out = limitTitle('English Speaking Auto Mechanic in Fethiye Workshop', 36);
    expect(out.endsWith(' in')).toBe(false);
    expect(out).toBe('English Speaking Auto Mechanic');
  });
});
