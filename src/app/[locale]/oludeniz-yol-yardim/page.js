import { buildSEOContract } from '@/lib/seo/canonical';
import TrustBadges from '@/components/TrustBadges';

const COPY = {
  tr: {
    title: 'Ölüdeniz 7/24 Oto Çekici & Yol Yardım | Bursalı Oto',
    description: 'Ölüdeniz, Hisarönü, Ovacık ve Kayaköy\'de yolda kalan araçlar için 7/24 hızlı oto çekici ve yol yardım servisi: +90 554 881 20 21.',
    h1: 'Ölüdeniz 7/24 Acil Yol Yardım ve Çekici',
    leadStrong: 'Ölüdeniz, Hisarönü, Ovacık veya Kayaköy\'de yolda mı kaldınız?',
    leadRest: ' WhatsApp üzerinden konumunuzu gönderin, 3 çekicilik filomuzdan uygun aracımız hemen yola çıksın; tahmini varış süresini mesafe ve trafiğe göre netçe paylaşalım.',
    intro: 'Özellikle yaz sezonunda Ölüdeniz ve Hisarönü rampalarında ısınma kaynaklı motor ve şanzıman arızaları sık görülür. Aracınızı güvenle alıp 7/24 kameralı servis alanımıza getirerek marka cihazlarıyla teşhisini yapabiliyoruz.',
    listHeading: 'Öne Çıkan Özellikler',
    items: [
      { title: 'Net Bilgi:', text: 'Tahmini varış süresini konuma göre aradığınızda açıkça söylüyoruz.' },
      { title: 'Özenli Yükleme:', text: 'Alçak şasili ve otomatik şanzımanlı araçlara göre yükleme planlıyoruz.' },
      { title: 'Şeffaf Fiyat:', text: 'Yerli ve yabancı tüm sürücüler için aynı net fiyat politikasını uyguluyoruz.' },
      { title: 'Güvenli Alan:', text: 'Aracınız Fethiye servisimizde 7/24 kameralarla izlenen alana alınır.' },
    ],
    waBtn: 'Konum Gönder (WhatsApp)',
    waText: 'Ölüdeniz bölgesindeyim, acil çekici lazım. Konumum:',
    callBtn: 'Acil Ara: +90 554 881 20 21',
    serviceName: 'Bursalı Oto Çekici - Ölüdeniz',
    serviceDesc: 'Ölüdeniz, Ovacık, Hisarönü ve Kayaköy için 7/24 oto kurtarma ve çekici hizmeti.',
  },
  en: {
    title: 'Ölüdeniz 24/7 Car Towing & Roadside Assistance | Bursali Oto',
    description: '24/7 emergency tow truck in Ölüdeniz, Hisarönü, Ovacık & Kayaköy. Send your WhatsApp location pin for quick dispatch from Fethiye: +90 554 881 20 21.',
    h1: 'Ölüdeniz 24/7 Roadside Assistance & Towing',
    leadStrong: 'Broken down in Ölüdeniz, Hisarönü, Ovacık, or Kayaköy?',
    leadRest: ' Send us your WhatsApp pin and we dispatch from our 3-truck fleet, giving you an honest ETA based on traffic and distance.',
    intro: 'Steep climbs between Ölüdeniz and Hisarönü often lead to overheating or transmission warnings in summer. We recover your vehicle safely to our CCTV-monitored workshop in Fethiye or your preferred address.',
    listHeading: 'Why Drivers Call Us',
    items: [
      { title: 'Clear ETA:', text: 'We give a realistic arrival window based on live distance and traffic.' },
      { title: 'Careful Loading:', text: 'Planned recovery for low-clearance cars and locked automatic gearboxes.' },
      { title: 'Same Fair Rates:', text: 'Equal transparent pricing for locals, expats, and holiday visitors.' },
      { title: 'Monitored Compound:', text: 'Your car is stored safely in our 24/7 camera-monitored Fethiye yard.' },
    ],
    waBtn: 'Send Location Pin (WhatsApp)',
    waText: 'Hello, I am in Ölüdeniz / Hisarönü and need a 24/7 tow truck. Here is my pin:',
    callBtn: 'Call Emergency: +90 554 881 20 21',
    serviceName: 'Bursalı Oto Recovery - Ölüdeniz',
    serviceDesc: '24/7 emergency towing and roadside help in Ölüdeniz, Ovacık and Hisarönü.',
  },
  ru: {
    title: 'Эвакуатор 24/7 Олюдениз и Хисароню | Bursalı Oto',
    description: 'Круглосуточный эвакуатор в Олюденизе, Хисароню, Оваджике и Каякёй. Отправьте точку в WhatsApp: +90 554 881 20 21.',
    h1: 'Эвакуатор 24/7 и техпомощь в Олюденизе',
    leadStrong: 'Машина встала в Олюденизе, Хисароню, Оваджике или Каякёй?',
    leadRest: ' Отправьте геопозицию в WhatsApp — мы сразу отправим ближайший эвакуатор из нашего парка (3 машины) и честно назовём время прибытия.',
    intro: 'На крутых подъёмах Олюдениз–Хисароню летом нередко случаются перегревы и ошибки АКПП. Доставим ваш автомобиль на охраняемую площадку нашего сервиса в Фетхие.',
    listHeading: 'Наши преимущества',
    items: [
      { title: 'Честное время:', text: 'Называем реальное время прибытия с учётом трафика.' },
      { title: 'Бережная погрузка:', text: 'Подбираем способ эвакуации для низких авто и авто с АКПП.' },
      { title: 'Прозрачная цена:', text: 'Единые понятные тарифы без разделения на туристов и местных.' },
      { title: 'Охраняемая территория:', text: 'Круглосуточное видеонаблюдение на базе сервиса в Фетхие.' },
    ],
    waBtn: 'Отправить геолокацию (WhatsApp)',
    waText: 'Здравствуйте! Нахожусь в Олюденизе / Хисароню, нужен эвакуатор. Геолокация:',
    callBtn: 'Срочный звонок: +90 554 881 20 21',
    serviceName: 'Эвакуатор Bursalı Oto - Олюдениз',
    serviceDesc: 'Круглосуточный эвакуатор в Олюденизе, Оваджике и Хисароню.',
  },
  uk: {
    title: 'Евакуатор 24/7 Олюденіз та Хісароню | Bursalı Oto',
    description: 'Цілодобовий евакуатор в Олюденізі, Хісароню, Оваджику та Каякьої. Надішліть геолокацію у WhatsApp: +90 554 881 20 21.',
    h1: 'Евакуатор 24/7 та техдопомога в Олюденізі',
    leadStrong: 'Авто зупинилося в Олюденізі, Хісароню, Оваджику чи Каякьої?',
    leadRest: ' Надішліть точку у WhatsApp — одразу відправимо евакуатор з наших 3 машин і назвемо реальний час прибуття.',
    intro: 'На підйомах Олюденіз–Хісароню влітку часто трапляються перегріви та помилки АКПП. Безпечно доставимо авто на майданчик сервісу у Фетхіє.',
    listHeading: 'Чому звертаються до нас',
    items: [
      { title: 'Чіткий час:', text: 'Повідомляємо реальний час прибуття залежно від відстані.' },
      { title: 'Дбайливе завантаження:', text: 'Плануємо завантаження під кліренс і стан трансмісії.' },
      { title: 'Прозора ціна:', text: 'Однакові справедливі тарифи для всіх водіїв.' },
      { title: 'Відеоспостереження 24/7:', text: 'Охоронювана стоянка нашого сервісу у Фетхіє.' },
    ],
    waBtn: 'Надіслати точку (WhatsApp)',
    waText: 'Добрий день! Знаходжусь в Олюденізі / Хісароню, потрібен евакуатор:',
    callBtn: 'Терміновий виклик: +90 554 881 20 21',
    serviceName: 'Евакуатор Bursalı Oto - Олюденіз',
    serviceDesc: 'Цілодобовий евакуатор в Олюденізі, Оваджику та Хісароню.',
  },
  ar: {
    title: 'سطحة 24/7 في أولودينيز وهيسارونو | بورصالي أوتو',
    description: 'خدمة سحب السيارات 24/7 في أولودينيز وهيسارونو وأوفاجيك وكاياكوي. أرسل موقعك عبر واتساب: +90 554 881 20 21.',
    h1: 'سطحة 24/7 والمساعدة على الطريق في أولودينيز',
    leadStrong: 'هل تعطلت سيارتك في أولودينيز أو هيسارونو أو أوفاجيك أو كاياكوي؟',
    leadRest: ' أرسل موقعك عبر واتساب وسننطلق من أسطولنا المكوّن من 3 سطحات مع إبلاغك بوقت الوصول التقديري بوضوح.',
    intro: 'المنحدرات بين أولودينيز وهيسارونو تسبب أحياناً ارتفاع حرارة المحرك أو أعطال القير صيفاً. ننقل سيارتك بأمان إلى ساحتنا المراقبة بالكاميرات في فتحية.',
    listHeading: 'لماذا يتصل السائقون بنا؟',
    items: [
      { title: 'معلومة واضحة:', text: 'نبلغك بوقت الوصول التقديري حسب المسافة وحالة الطريق.' },
      { title: 'تحميل آمن:', text: 'نخطط التحميل بما يناسب ارتفاع السيارة وحالة ناقل الحركة.' },
      { title: 'تسعير عادل:', text: 'نفس الأسعار الواضحة لجميع السائقين والزوار.' },
      { title: 'حفظ آمن 24/7:', text: 'موقف مراقب بالكاميرات في مركزنا بفتحية.' },
    ],
    waBtn: 'أرسل الموقع (واتساب)',
    waText: 'مرحباً، أنا في منطقة أولودينيز / هيسارونو وأحتاج إلى سطحة طوارئ. موقعي:',
    callBtn: 'اتصل للطوارئ: +90 554 881 20 21',
    serviceName: 'سطحة بورصالي أوتو - أولودينيز',
    serviceDesc: 'خدمة سحب وإنقاذ السيارات 24/7 في أولودينيز وهيسارونو وأوفاجيك.',
  },
};

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const c = COPY[locale] || COPY.tr;

  return buildSEOContract({
    locale,
    path: '/oludeniz-yol-yardim',
    title: c.title,
    description: c.description,
  });
}

export default async function OludenizYolYardimPage({ params }) {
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
      areaServed: ['Ölüdeniz', 'Ovacık', 'Hisarönü', 'Kayaköy'],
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
              <li key={i}>
                <strong>{item.title}</strong> {item.text}
              </li>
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
