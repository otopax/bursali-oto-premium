import { buildSEOContract } from '@/lib/seo/canonical';
import TrustBadges from '@/components/TrustBadges';

const COPY = {
  tr: {
    title: 'Kalkan & Kaş 7/24 Oto Çekici & Yol Yardım | Bursalı Oto',
    description: 'Kalkan, Kaş ve Seydikemer hattında yolda kalan araçlar için 7/24 oto çekici ve marka cihazlı teşhis desteği. WhatsApp konum: +90 554 881 20 21.',
    h1: 'Kalkan & Kaş 7/24 Oto Çekici ve Yol Yardım',
    leadStrong: 'Kalkan, Kaş veya Seydikemer güzergahında yolda mı kaldınız?',
    leadRest: ' Özellikle yaz sıcaklarında rampa ve uzun yolda arıza yapan araçlarınız için Fethiye\'den 3 çekicimizle 7/24 yol yardım desteği sağlıyoruz.',
    intro: 'Kalkan ve Kaş yolu rampa yapısı nedeniyle motor harareti, şanzıman uyarısı ve fren sorunlarına sık sahne olur. Aracınızı konumunuzdan dikkatle yükleyip Fethiye Yeni Sanayi Sitesi\'ndeki merkez servisimize getirerek marka cihazlarıyla arıza tespitini yapabiliyoruz.',
    listHeading: 'Bölgeye Özel Hizmetlerimiz',
    items: [
      'Kalkan, Kaş ve Seydikemer hattına 7/24 çekici çıkışı',
      'Binek araçlar, alçak şasili spor modeller ve büyük SUV\'lar için uygun taşıma imkanı',
      'Fethiye servisimizde ISTA, XENTRY, ODIS, PIWIS cihazlarıyla arıza tespiti',
      'İşlem öncesi şeffaf yazılı teklif ve WhatsApp bilgilendirmesi',
    ],
    waBtn: 'Konum Gönder (WhatsApp)',
    waText: 'Kalkan / Kaş bölgesindeyim, acil çekici lazım. Konumum:',
    callBtn: 'Acil Çekici Çağır: +90 554 881 20 21',
    serviceName: 'Bursalı Oto Çekici - Kalkan & Kaş',
    serviceDesc: 'Kalkan, Kaş, Patara ve Seydikemer için 7/24 oto çekici ve yol yardım hizmeti.',
  },
  en: {
    title: 'Kalkan & Kaş 24/7 Car Towing & Roadside Help | Bursali Oto',
    description: '24/7 recovery truck from Fethiye to Kalkan, Kaş & Seydikemer. Safe transport for BMW, Mercedes, Porsche, and SUVs to our diagnostic workshop.',
    h1: 'Kalkan & Kaş 24/7 Emergency Tow Truck',
    leadStrong: 'Broken down on the Kalkan, Kaş, or Seydikemer coastal road?',
    leadRest: ' Our 3-truck recovery fleet runs 24/7 from Fethiye to help drivers facing overheating, gearbox warnings, or roadside breakdowns.',
    intro: 'Steep climbs and summer heat along the Kalkan–Kaş route frequently trigger cooling, brake, or automatic transmission issues. We load your vehicle carefully and can bring it straight to our Fethiye workshop for full brand diagnostics.',
    listHeading: 'Regional Support',
    items: [
      '24/7 dispatch covering Kalkan, Kaş, Patara, and Seydikemer',
      'Capacity for passenger sedans, low-clearance cars, and large SUVs',
      'Direct recovery to our Fethiye workshop with ISTA, XENTRY, ODIS & PIWIS',
      'English-speaking coordination and upfront written repair quotes',
    ],
    waBtn: 'Send Location Pin (WhatsApp)',
    waText: 'Hello, I am in the Kalkan / Kaş area and need a 24/7 tow truck. Location:',
    callBtn: 'Call Emergency Tow: +90 554 881 20 21',
    serviceName: 'Bursalı Oto Recovery - Kalkan & Kaş',
    serviceDesc: '24/7 car towing and roadside assistance for Kalkan, Kaş and Seydikemer.',
  },
  ru: {
    title: 'Эвакуатор 24/7 Калкан и Каш | Bursalı Oto Servis',
    description: 'Круглосуточный эвакуатор в Калкан, Каш и Сейдикемер. Доставка легковых авто и внедорожников на диагностику в Фетхие: +90 554 881 20 21.',
    h1: 'Эвакуатор 24/7 в Калкан и Каш',
    leadStrong: 'Нужен эвакуатор на трассе Калкан — Каш или в Сейдикемер?',
    leadRest: ' Наши 3 эвакуатора круглосуточно выезжают из Фетхие для помощи при перегреве, ошибках АКПП или поломке в дороге.',
    intro: 'Затяжные подъёмы и летняя жара на дороге в Калкан и Каш нередко вызывают перегрев двигателя или отказ коробки передач. Мы аккуратно загрузим авто и доставим в сервис в Фетхие для марочной диагностики.',
    listHeading: 'Возможности для этого маршрута',
    items: [
      'Круглосуточный выезд в Калкан, Каш, Патару и Сейдикемер',
      'Перевозка седанов, автомобилей с низким клиренсом и крупных внедорожников',
      'Марочная диагностика ISTA, XENTRY, ODIS, PIWIS на нашей базе в Фетхие',
      'Письменное согласование сметы перед ремонтом и поддержка по-русски',
    ],
    waBtn: 'Отправить геолокацию (WhatsApp)',
    waText: 'Здравствуйте! Нахожусь в районе Калкана / Каша, нужен эвакуатор. Геолокация:',
    callBtn: 'Вызвать эвакуатор: +90 554 881 20 21',
    serviceName: 'Эвакуатор Bursalı Oto - Калкан и Каш',
    serviceDesc: 'Круглосуточный эвакуатор в Калкане, Каше и Сейдикемер.',
  },
  uk: {
    title: 'Евакуатор 24/7 Калкан та Каш | Bursalı Oto Servis',
    description: 'Цілодобовий евакуатор у Калкан, Каш і Сейдікемер. Доставка авто на діагностику у Фетхіє: +90 554 881 20 21.',
    h1: 'Евакуатор 24/7 у Калкан та Каш',
    leadStrong: 'Зупинилися в дорозі біля Калкана, Каша чи Сейдікемера?',
    leadRest: ' Наші 3 евакуатори цілодобово виїжджають із Фетхіє при перегріві, помилках АКПП чи поломках.',
    intro: 'Підйоми та спека на дорозі Калкан–Каш часто спричиняють перегрів або проблеми з коробкою передач. Дбайливо завантажимо авто та доставимо на сервіс у Фетхіє.',
    listHeading: 'Можливості на маршруті',
    items: [
      'Цілодобовий виїзд у Калкан, Каш, Патару та Сейдікемер',
      'Перевезення седанів, авто з низьким кліренсом та великих позашляховиків',
      'Діагностика ISTA, XENTRY, ODIS, PIWIS у Фетхіє',
      'Прозорий письмовий кошторис перед початком ремонту',
    ],
    waBtn: 'Надіслати точку (WhatsApp)',
    waText: 'Добрий день! Потрібен евакуатор у районі Калкана / Каша. Моя геолокація:',
    callBtn: 'Викликати евакуатор: +90 554 881 20 21',
    serviceName: 'Евакуатор Bursalı Oto - Калкан і Каш',
    serviceDesc: 'Цілодобовий евакуатор у Калкані, Каші та Сейдікемері.',
  },
  ar: {
    title: 'سطحة 24/7 في كالكان وكاش | بورصالي أوتو',
    description: 'خدمة سحب السيارات 24/7 من فتحية إلى كالكان وكاش وسيديكيمير مع إمكانية الفحص المخصص في ورشتنا بفتحية: +90 554 881 20 21.',
    h1: 'سطحة طوارئ 24/7 في كالكان وكاش',
    leadStrong: 'هل تعطلت سيارتك على طريق كالكان أو كاش أو سيديكيمير؟',
    leadRest: ' ينطلق أسطولنا المكوّن من 3 سطحات من فتحية على مدار الساعة للمساعدة في حالات ارتفاع الحرارة أو أعطال القير.',
    intro: 'المرتفعات وحرارة الصيف على طريق كالكان–كاش قد تسبب أعطال التبريد أو ناقل الحركة. ننقل سيارتك بعناية إلى ورشتنا في فتحية للفحص المخصص.',
    listHeading: 'خدماتنا على هذا الخط',
    items: [
      'وصول على مدار الساعة إلى كالكان وكاش وباتارا وسيديكيمير',
      'قدرة على نقل سيارات السيدان والسيارات المنخفضة وسيارات الدفع الرباعي الكبيرة',
      'فحص مباشر في ورشتنا بأجهزة ISTA و XENTRY و ODIS و PIWIS',
      'تواصل واضح وعرض سعر مكتوب قبل أي إصلاح',
    ],
    waBtn: 'أرسل الموقع (واتساب)',
    waText: 'مرحباً، أنا في منطقة كالكان / كاش وأحتاج إلى سطحة طوارئ. موقعي:',
    callBtn: 'اطلب السطحة: +90 554 881 20 21',
    serviceName: 'سطحة بورصالي أوتو - كالكان وكاش',
    serviceDesc: 'خدمة سحب السيارات 24/7 في كالكان وكاش وسيديكيمير.',
  },
};

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const c = COPY[locale] || COPY.tr;

  return buildSEOContract({
    locale,
    path: '/kalkan-kas-yol-yardim',
    title: c.title,
    description: c.description,
  });
}

export default async function KalkanKasCekiciPage({ params }) {
  const { locale } = await params;
  const c = COPY[locale] || COPY.tr;
  const waHref = `https://wa.me/905548812021?text=${encodeURIComponent(c.waText)}`;

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'EmergencyService',
      name: c.serviceName,
      description: c.serviceDesc,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Taşyaka Mahallesi, Yeni Sanayi Sitesi, 264. Sokak, No: 1/2',
        addressLocality: 'Fethiye',
        addressRegion: 'Muğla',
        postalCode: '48300',
        addressCountry: 'TR',
      },
      areaServed: ['Kalkan', 'Kaş', 'Seydikemer', 'Patara'],
      telephone: '+905548812021',
    },
  ];

  return (
    <main style={{ paddingTop: '100px', minHeight: '100vh' }}>
      <div className="container">
        <div className="glass-panel" style={{ padding: '3rem', marginBottom: '3rem' }}>
          <h1 style={{ color: 'var(--gold)', marginBottom: '1.5rem', fontSize: '2.5rem' }}>{c.h1}</h1>

          <div className="answer-first-block" style={{ backgroundColor: 'rgba(255, 215, 0, 0.05)', padding: '1.5rem', borderRadius: '8px', borderLeft: '4px solid var(--gold)', marginBottom: '2rem' }}>
            <p style={{ fontSize: '1.2rem', lineHeight: '1.6', margin: 0 }}>
              <strong>{c.leadStrong}</strong>
              {c.leadRest}
            </p>
          </div>

          <p style={{ fontSize: '1.2rem', lineHeight: '1.8', marginBottom: '2rem' }}>{c.intro}</p>

          <h2 style={{ marginBottom: '1rem', color: 'var(--text-light)' }}>{c.listHeading}</h2>
          <ul style={{ listStyleType: 'disc', marginInlineStart: '2rem', fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '2rem' }}>
            {c.items.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>

          <TrustBadges />

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '3rem' }}>
            <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ display: 'flex', alignItems: 'center' }}>
              <span aria-hidden="true" style={{ marginInlineEnd: '8px' }}>📍</span> {c.waBtn}
            </a>
            <a href="tel:+905548812021" className="btn btn-gold">{c.callBtn}</a>
          </div>
        </div>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </main>
  );
}
