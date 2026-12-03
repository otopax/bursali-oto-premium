import { buildSEOContract } from '@/lib/seo/canonical';
import TrustBadges from '@/components/TrustBadges';

const COPY = {
  tr: {
    title: 'Göcek 7/24 Oto Çekici & Yol Yardım | Bursalı Oto Servis',
    description: 'Göcek marina, oteller ve Dalaman hattında yolda kalan araçlar için 3 çekicili filomuzla 7/24 oto kurtarma ve yol yardım: 0554 881 20 21.',
    h1: 'Göcek Oto Çekici ve Yol Yardım',
    leadStrong: 'Göcek marina, koylardaki oteller veya Dalaman güzergahında yolda mı kaldınız?',
    leadRest: ' Binek araçlar (BMW, Mercedes, Porsche, Audi vb.) ve ticari araçlar (Vito, Sprinter) için kendi 3 adet çekicimizle 7/24 destek sağlıyoruz.',
    intro: 'Göcek bölgesindeki araç sahipleri ve transfer filoları için alçak şasili veya şanzımanı P konumunda kilitlenmiş araçlara uygun yükleme planlaması yapar, dilerseniz aracınızı Fethiye Yeni Sanayi Sitesi\'ndeki merkez servisimize güvenle ulaştırırız.',
    listHeading: 'Hizmet Kapsamımız',
    items: [
      'Alçak şasili ve Air süspansiyonlu araçlara uygun kayar kasa ve yükleme',
      'Otomatik şanzımanı kilitlenen araçlar için özenli tekerlek destekli kurtarma',
      'Göcek ve Dalaman hattına hızlı çıkış (7/24 WhatsApp konum alma)',
      'Türkçe ve İngilizce iletişim desteği (0554 881 20 21)',
    ],
    waBtn: 'Konum Gönder (WhatsApp)',
    waText: 'Göcek bölgesindeyim, acil çekici lazım. Konumum:',
    callBtn: 'Çekici Çağır: 0554 881 20 21',
    serviceName: 'Bursalı Oto Çekici - Göcek',
    serviceDesc: 'Göcek ve Dalaman hattı için 7/24 oto kurtarma ve yol yardım hizmeti.',
  },
  en: {
    title: 'Göcek 24/7 Tow Truck & Roadside Assistance | Bursali Oto',
    description: '24/7 emergency car towing and roadside assistance around Göcek marina, resorts, and Dalaman Airport route. Send WhatsApp location pin: 0554 881 20 21.',
    h1: 'Göcek 24/7 Tow Truck & Roadside Assistance',
    leadStrong: 'Stranded around Göcek Marina, nearby bays, or the Dalaman Airport road?',
    leadRest: ' We operate our own fleet of 3 recovery trucks 24/7 for passenger cars (BMW, Mercedes, Porsche, Audi) and Vito/Sprinter vans.',
    intro: 'For low-clearance vehicles or automatic transmissions locked in Park, we plan appropriate loading gear and transport your vehicle safely to your chosen destination or our Fethiye workshop.',
    listHeading: 'Service Highlights',
    items: [
      'Low-angle flatbed loading suitable for sports cars and air-suspension SUVs',
      'Careful wheel-dolly recovery when an automatic gearbox cannot enter Neutral',
      'Fast dispatch to Göcek and Dalaman via live WhatsApp location pin',
      'English-speaking roadside coordination (0554 881 20 21)',
    ],
    waBtn: 'Send Location Pin (WhatsApp)',
    waText: 'Hello, I am in the Göcek / Dalaman area and need a 24/7 tow truck. Here is my location:',
    callBtn: 'Call Tow Truck: 0554 881 20 21',
    serviceName: 'Bursalı Oto Recovery - Göcek',
    serviceDesc: '24/7 car towing and roadside assistance for Göcek and Dalaman.',
  },
  ru: {
    title: 'Эвакуатор 24/7 Гёчек и Даламан | Bursalı Oto Servis',
    description: 'Круглосуточный эвакуатор у марины Гёчек, отелей и по трассе на Даламан (3 собственные машины). Отправьте геолокацию в WhatsApp: 0554 881 20 21.',
    h1: 'Эвакуатор 24/7 и техпомощь в Гёчеке',
    leadStrong: 'Нужен эвакуатор в районе марины Гёчек, бухт или трассы на Даламан?',
    leadRest: ' Мы работаем круглосуточно на собственном парке из 3 эвакуаторов для легковых авто и микроавтобусов Vito/Sprinter.',
    intro: 'Для низких автомобилей, машин с пневмоподвеской или заблокированной АКПП подбираем подходящий способ погрузки и доставляем авто в наш сервис в Фетхие или по вашему адресу.',
    listHeading: 'Особенности сервиса',
    items: [
      'Сдвижная платформа для автомобилей с низким клиренсом',
      'Подкатные тележки при блокировке автоматической коробки передач',
      'Оперативный выезд в Гёчек и Даламан по геопозиции WhatsApp (24/7)',
      'Поддержка на русском, английском и турецком языках',
    ],
    waBtn: 'Отправить геолокацию (WhatsApp)',
    waText: 'Здравствуйте! Нахожусь в районе Гёчека, нужен срочный эвакуатор. Моя геолокация:',
    callBtn: 'Вызвать эвакуатор: 0554 881 20 21',
    serviceName: 'Эвакуатор Bursalı Oto - Гёчек',
    serviceDesc: 'Круглосуточный эвакуатор в Гёчеке и Даламане.',
  },
  uk: {
    title: 'Евакуатор 24/7 Гечек та Даламан | Bursalı Oto Servis',
    description: 'Цілодобовий евакуатор біля марини Гечек та траси на Даламан (3 власні машини). Надішліть геолокацію у WhatsApp: 0554 881 20 21.',
    h1: 'Евакуатор 24/7 та техдопомога у Гечеку',
    leadStrong: 'Зупинилися біля марини Гечек або дорогою на Даламан?',
    leadRest: ' Працюємо цілодобово власним парком із 3 евакуаторів для легкових авто та мікроавтобусів Vito/Sprinter.',
    intro: 'Для низьких авто або машин із заблокованою АКПП підбираємо безпечний спосіб завантаження та доставляємо авто до нашого сервісу у Фетхіє або за вашою адресою.',
    listHeading: 'Переваги сервісу',
    items: [
      'Платформа з малим кутом заїзду для низьких авто',
      'Підкатні візки при блокуванні АКПП',
      'Швидкий виїзд у Гечек та Даламан за точкою WhatsApp',
      'Підтримка українською, англійською та турецькою мовами',
    ],
    waBtn: 'Надіслати точку (WhatsApp)',
    waText: 'Добрий день! Знаходжусь у районі Гечека, потрібен терміновий евакуатор:',
    callBtn: 'Викликати евакуатор: 0554 881 20 21',
    serviceName: 'Евакуатор Bursalı Oto - Гечек',
    serviceDesc: 'Цілодобова евакуація авто у Гечеку та Даламані.',
  },
  ar: {
    title: 'سطحة 24/7 في غوجيك ودالامان | بورصالي أوتو',
    description: 'خدمة سحب السيارات 24/7 حول مارينا غوجيك وطريق مطار دالامان عبر 3 سطحات مجهزة. أرسل موقعك عبر واتساب: 0554 881 20 21.',
    h1: 'سطحة 24/7 والمساعدة على الطريق في غوجيك',
    leadStrong: 'هل تعطلت سيارتك قرب مارينا غوجيك أو طريق دالامان؟',
    leadRest: ' نوفر خدمة سحب على مدار الساعة بأسطولنا المكوّن من 3 سطحات للسيارات الخاصة وفانات فيتو وسبرينتر.',
    intro: 'نخطط التحميل المناسب للسيارات المنخفضة أو ذات القير المغلق وننقل سيارتك بأمان إلى ورشتنا في فتحية أو أي وجهة تختارها.',
    listHeading: 'مزايا الخدمة',
    items: [
      'منصة تحميل منخفضة مناسبة للسيارات الرياضية والتعليق الهوائي',
      'عربات مساعدة عند انغلاق ناقل الحركة الأوتوماتيكي',
      'استجابة سريعة في غوجيك ودالامان عند إرسال الموقع عبر واتساب',
      'دعم تواصل بالتركية والإنجليزية والعربية',
    ],
    waBtn: 'أرسل الموقع (واتساب)',
    waText: 'مرحباً، أنا في منطقة غوجيك وأحتاج إلى سطحة طوارئ. موقعي:',
    callBtn: 'اطلب السطحة: 0554 881 20 21',
    serviceName: 'سطحة بورصالي أوتو - غوجيك',
    serviceDesc: 'خدمة سحب وإنقاذ السيارات 24/7 في غوجيك ودالامان.',
  },
};

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const c = COPY[locale] || COPY.tr;

  return buildSEOContract({
    locale,
    path: '/gocek-cekici',
    title: c.title,
    description: c.description,
  });
}

export default async function GocekCekiciPage({ params }) {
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
      areaServed: ['Göcek', 'Dalaman', 'İnlice'],
      telephone: '+90-554-881-20-21',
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
