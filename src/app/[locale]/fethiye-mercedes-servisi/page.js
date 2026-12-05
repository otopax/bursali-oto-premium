import { buildSEOContract, SITE_URL } from '@/lib/seo/canonical';
import TrustBadges from '@/components/TrustBadges';
import PremiumWorkshopMatrix from '@/components/PremiumWorkshopMatrix';

const COPY = {
  tr: {
    title: 'Fethiye Mercedes Özel Servisi | XENTRY Teşhis & Bakım | Bursalı Oto',
    description: 'Fethiye\'de Mercedes-Benz binek ve SUV araçlar için XENTRY cihazıyla arıza tespiti, 7G/9G-Tronic şanzıman bakımı ve yazılı teklif.',
    h1: 'Fethiye Mercedes Özel Servisi',
    leadStrong: 'Evet, Fethiye\'de Mercedes-Benz araçlara atölyemizdeki Mercedes XENTRY marka cihazı ile özel servis hizmeti sağlıyoruz.',
    leadRest: ' A, B, C, E, S serisi ve CLA, GLA, GLC, GLE dahil tüm binek ve SUV modellerin ağır bakım, şanzıman, motor ve elektronik onarımlarını işlem öncesi yazılı teklifle yapıyoruz.',
    intro: 'Bursalı Oto Servis olarak 1986\'dan beri süren aile tecrübemizi Mercedes-Benz mühendisliğiyle buluşturuyoruz. Elektriksel, mekanik veya şanzıman kaynaklı arızaları önce XENTRY ile tespit ediyor, OEM spesifikasyonlu parça ve yağ seçimini sizinle netleştirip yazılı teklifle çözüyoruz.',
    scopeHeading: 'Hizmetlerimiz',
    items: [
      'Mercedes XENTRY ile bilgisayarlı arıza tespiti ve kalibrasyon',
      '722.9 7G-Tronic (236.14/236.15), 725.0 9G-Tronic (236.17) ve 7G/8G-DCT şanzıman bakımı + XENTRY adaptasyonu',
      'Airmatic (havalı süspansiyon) arıza onarımı ve seviye kalibrasyonu',
      'OM ve M serisi dizel/benzinli motor bakımı ve revizyonu',
      'DPF (dizel partikül filtresi) ve AdBlue sistemi arıza çözümleri',
      'Periyodik bakım, fren, yürüyen aksam ve işlem öncesi yazılı teklif süreci',
    ],
    faqHeading: 'Sıkça Sorulan Sorular — Fethiye Mercedes Servisi',
    faqs: [
      {
        q: 'Fethiye\'de Mercedes-Benz yetkili servisi misiniz, hangi teşhis cihazını kullanıyorsunuz?',
        a: 'Bursalı Oto Servis, 1986\'dan beri Taşyaka, 264. Sk. Sanayi Sitesi 1/2 adresinde çalışan bağımsız bir özel servistir; yetkili bayi değildir. Mercedes-Benz binek ve SUV modellerde arıza okuma, kalibrasyon ve şanzıman adaptasyonu atölyemizdeki Mercedes XENTRY sistemiyle yapılır. Çalışma saatleri Pazartesi–Cumartesi 08:30–19:30\'dur; Pazar kapalıdır.',
      },
      {
        q: '7G-Tronic, 9G-Tronic ve DCT bakımlarında hangi yağ ve süreç uygulanır?',
        a: 'Önce XENTRY ile şanzıman kontrol ünitesi ve değerleri incelenir. Şanzıman tipine uygun MB BeVo / OEM spesifikasyonlu yağ ve filtre seçenekleriyle işlem öncesi yazılı teklif sunulur; yalnızca onayınız sonrasında bakıma ve XENTRY adaptasyonuna geçilir.',
      },
      {
        q: 'Mercedes aracım yolda kalırsa Fethiye ve çevresinde çekici gönderiyor musunuz?',
        a: 'Evet. Kendi bünyemizdeki 3 adet çekici ile Fethiye, Göcek, Ölüdeniz, Dalaman, Kaş, Kalkan ve Seydikemer hattında 7/24 oto kurtarma desteği sağlıyoruz. +90 554 881 20 21 numarasından arayabilir veya WhatsApp\'tan konum gönderebilirsiniz.',
      },
    ],
    waBtn: 'Mercedes Uzmanına WhatsApp\'tan Sor',
    waText: 'Merhaba, Mercedes aracım için XENTRY teşhis / bakım konusunda yazılı teklif almak istiyorum.',
    callBtn: 'Hemen Ara: +90 554 881 20 21',
    schemaDesc: 'Fethiye Mercedes Özel Servisi. Mercedes XENTRY ile arıza tespiti, 7G/9G-Tronic bakım ve işlem öncesi yazılı teklif.',
    serviceName: 'Mercedes-Benz Özel Servis ve XENTRY Teşhis',
  },
  en: {
    title: 'Fethiye Mercedes-Benz Specialist | XENTRY Diagnostics | Bursali Oto',
    description: 'Mercedes-Benz passenger car & SUV specialist in Fethiye. XENTRY diagnostics, 7G/9G-Tronic & DCT fluid service, and upfront written quotes.',
    h1: 'Fethiye Mercedes-Benz Specialist Service',
    leadStrong: 'Yes, we service Mercedes-Benz vehicles in Fethiye with Mercedes XENTRY diagnostics directly in our workshop.',
    leadRest: ' Covering A, B, C, E, S-Class sedans and CLA, GLA, GLC, GLE SUVs, we handle maintenance, gearbox care, engine work, and electronics with upfront written quotes.',
    intro: 'With family craftsmanship since 1986, we pair experience with Mercedes-Benz engineering. Every electrical, mechanical, or transmission issue is diagnosed with XENTRY first, followed by a clear written quote specifying OEM-grade fluids and parts.',
    scopeHeading: 'Mercedes-Benz Services',
    items: [
      'Mercedes XENTRY fault diagnostics and system calibration',
      '722.9 7G-Tronic (236.14/236.15), 725.0 9G-Tronic (236.17) & 7G/8G-DCT service with XENTRY adaptation',
      'Airmatic air suspension fault repair and height calibration',
      'OM & M-series diesel and petrol engine servicing and rebuilds',
      'DPF and AdBlue system diagnostics and repair',
      'Scheduled maintenance, brakes, suspension work, and upfront written quotes',
    ],
    faqHeading: 'Frequently Asked Questions — Mercedes-Benz Service in Fethiye',
    faqs: [
      {
        q: 'Are you an independent Mercedes-Benz workshop in Fethiye and do you use XENTRY?',
        a: 'Bursalı Oto Servis is an independent family workshop founded in 1986 at Taşyaka, 264. Sk. Sanayi Sitesi 1/2, 48300 Fethiye/Muğla — not an authorized dealership. We use Mercedes XENTRY directly in our workshop for diagnostics, calibration, and transmission adaptations, open Monday to Saturday 08:30–19:30; Sunday closed.',
      },
      {
        q: 'How are 7G-Tronic, 9G-Tronic, and DCT fluid services quoted and performed?',
        a: 'We inspect transmission data with XENTRY first and send a clear written quote detailing MB BeVo / OEM-spec fluids and filter kits. Work and XENTRY adaptation start only after your approval.',
      },
      {
        q: 'Do you offer 24/7 roadside towing for Mercedes-Benz around Fethiye and Göcek?',
        a: 'Yes. Our fleet of 3 recovery trucks operates 24/7 across Fethiye, Göcek, Ölüdeniz, Dalaman, Kaş, Kalkan, and Seydikemer. Call +90 554 881 20 21 or share your location pin via WhatsApp.',
      },
    ],
    waBtn: 'Ask Mercedes Specialist on WhatsApp',
    waText: 'Hello, I would like a written quote for Mercedes XENTRY diagnostics or servicing in Fethiye.',
    callBtn: 'Call Now: +90 554 881 20 21',
    schemaDesc: 'Independent Mercedes-Benz specialist in Fethiye with XENTRY diagnostics and upfront written quotes.',
    serviceName: 'Mercedes-Benz Specialist Diagnostics & Repair',
  },
  ru: {
    title: 'Спецсервис Mercedes в Фетхие | Диагностика XENTRY | Bursalı Oto',
    description: 'Сервис легковых и SUV Mercedes-Benz в Фетхие: диагностика XENTRY, обслуживание АКПП 7G/9G-Tronic и DCT, смета до начала работ.',
    h1: 'Специализированный сервис Mercedes в Фетхие',
    leadStrong: 'Да, в Фетхие мы обслуживаем Mercedes-Benz с применением дилерского комплекса Mercedes XENTRY.',
    leadRest: ' Работаем со всеми легковыми моделями A, B, C, E, S-класса и кроссоверами CLA, GLA, GLC, GLE: предоставляем письменную смету до начала любых работ (семейный сервис с 1986 года).',
    intro: 'С помощью Mercedes XENTRY мы точно определяем причину неисправности электрики, двигателя или трансмиссии, подбираем масла и детали строго по допускам BeVo/OEM и согласовываем стоимость заранее.',
    scopeHeading: 'Услуги для Mercedes-Benz',
    items: [
      'Компьютерная диагностика и калибровка через Mercedes XENTRY',
      'Обслуживание АКПП 722.9 7G-Tronic (236.14/236.15), 725.0 9G-Tronic (236.17) и 7G/8G-DCT с адаптацией в XENTRY',
      'Ремонт и калибровка пневмоподвески Airmatic',
      'ТО и ремонт дизельных и бензиновых двигателей серий OM и M',
      'Диагностика и ремонт систем DPF и AdBlue',
      'Плановое ТО, тормозная система, ходовая часть и письменная смета до начала работ',
    ],
    faqHeading: 'Частые вопросы — сервис Mercedes-Benz в Фетхие',
    faqs: [
      {
        q: 'Какое оборудование используется для диагностики Mercedes-Benz в Фетхие?',
        a: 'Bursalı Oto Servis — независимый семейный сервис с 1986 года (Taşyaka, 264. Sk. Sanayi Sitesi 1/2, Фетхие; не официальный дилер). Для легковых и SUV Mercedes-Benz мы применяем систему Mercedes XENTRY. График: Пн–Сб 08:30–19:30, воскресенье закрыто.',
      },
      {
        q: 'Как проходит обслуживание 7G-Tronic, 9G-Tronic и DCT и расчёт стоимости?',
        a: 'Сначала проверяем блок управления коробкой в XENTRY, затем выдаём письменную смету с маслами и фильтрами по допускам MB BeVo/OEM. Обслуживание и адаптация выполняются только после вашего подтверждения.',
      },
      {
        q: 'Можно ли вызвать эвакуатор для Mercedes в Фетхие, Гёчеке или Олюденизе?',
        a: 'Да. У нас 3 собственных эвакуатора 24/7 по районам Фетхие, Гёчек, Олюдениз, Даламан, Каш и Калкан. Позвоните на +90 554 881 20 21 или отправьте геолокацию в WhatsApp.',
      },
    ],
    waBtn: 'Написать мастеру Mercedes в WhatsApp',
    waText: 'Здравствуйте! Нужна диагностика Mercedes XENTRY или обслуживание в Фетхие.',
    callBtn: 'Позвонить: +90 554 881 20 21',
    schemaDesc: 'Спецсервис Mercedes-Benz в Фетхие: диагностика XENTRY и обслуживание 7G/9G-Tronic.',
    serviceName: 'Диагностика и ремонт Mercedes-Benz',
  },
  uk: {
    title: 'Спецсервіс Mercedes у Фетхіє | Діагностика XENTRY | Bursalı Oto',
    description: 'Сервіс легкових та SUV Mercedes-Benz у Фетхіє: діагностика XENTRY, обслуговування АКПП 7G/9G-Tronic та DCT, письмовий кошторис.',
    h1: 'Спеціалізований сервіс Mercedes у Фетхіє',
    leadStrong: 'Так, у Фетхіє ми обслуговуємо Mercedes-Benz за допомогою марочного комплексу Mercedes XENTRY.',
    leadRest: ' Працюємо з легковими моделями A, B, C, E, S-класу та кросоверами CLA, GLA, GLC, GLE із письмовим погодженням вартості до початку робіт (сімейний сервіс з 1986 року).',
    intro: 'Через Mercedes XENTRY ми точно знаходимо несправність електрики, двигуна чи трансмісії, підбираємо оливи за допусками BeVo/OEM та фіксуємо кошторис письмово.',
    scopeHeading: 'Послуги для Mercedes-Benz',
    items: [
      'Діагностика та калібрування через Mercedes XENTRY',
      'Сервіс АКПП 722.9 7G-Tronic, 725.0 9G-Tronic та 7G/8G-DCT з адаптацією в XENTRY',
      'Діагностика, ремонт та калібрування пневмопідвіски Airmatic',
      'ТО та ремонт двигунів серій OM і M',
      'Вирішення проблем систем DPF та AdBlue',
      'Планове ТО, гальмівна система, ходова частина та письмовий кошторис до початку робіт',
    ],
    faqHeading: 'Поширені запитання — сервіс Mercedes-Benz у Фетхіє',
    faqs: [
      {
        q: 'Яке обладнання використовується для Mercedes-Benz у Фетхіє?',
        a: 'Bursalı Oto Servis — незалежний сімейний сервіс із 1986 року (Taşyaka, 264. Sk. Sanayi Sitesi 1/2, Фетхіє; не офіційний дилер). Для діагностики та адаптацій Mercedes-Benz використовуємо систему Mercedes XENTRY. Графік: Пн–Сб 08:30–19:30, неділя зачинено.',
      },
      {
        q: 'Як узгоджується вартість обслуговування 7G/9G-Tronic та DCT?',
        a: 'Спочатку перевіряємо трансмісію через XENTRY, потім надаємо письмовий кошторис із оливами та фільтрами за допусками MB BeVo/OEM. Роботи починаються лише після вашого погодження.',
      },
      {
        q: 'Чи є евакуатор у Фетхіє, Гечеку та Олюденізі?',
        a: 'Так, 3 власні евакуатори працюють 24/7 у Фетхіє, Гечеку, Олюденізі, Даламані, Каші та Калкані. Телефонуйте +90 554 881 20 21 або надсилайте геолокацію у WhatsApp.',
      },
    ],
    waBtn: 'Написати майстру Mercedes у WhatsApp',
    waText: 'Добрий день! Потрібна діагностика Mercedes XENTRY або обслуговування у Фетхіє.',
    callBtn: 'Зателефонувати: +90 554 881 20 21',
    schemaDesc: 'Спецсервіс Mercedes-Benz у Фетхіє: діагностика XENTRY та сервіс 7G/9G-Tronic.',
    serviceName: 'Діагностика та ремонт Mercedes-Benz',
  },
  ar: {
    title: 'صيانة مرسيدس في فتحية | فحص XENTRY | بورصالي أوتو',
    description: 'مركز متخصص لسيارات مرسيدس بنز الخاصة والدفع الرباعي في فتحية: فحص XENTRY، صيانة نواقل 7G/9G-Tronic و DCT وعرض سعر مكتوب قبل العمل.',
    h1: 'مركز صيانة مرسيدس المتخصص في فتحية',
    leadStrong: 'نعم، نقدم في فتحية خدمة صيانة مرسيدس بنز باستخدام جهاز الفحص المخصص Mercedes XENTRY في ورشتنا.',
    leadRest: ' نخدم جميع سيارات الفئات A و B و C و E و S وطرازات الدفع الرباعي CLA و GLA و GLC و GLE مع تقديم عرض سعر مكتوب قبل بدء أي عمل (خبرة عائلية منذ 1986).',
    intro: 'نحدد الأعطال الكهربائية والميكانيكية وأعطال نواقل الحركة بدقة عبر XENTRY، ثم نستخدم زيوت وقطع غيار وفق معايير BeVo و OEM بعد موافقتك على العرض المكتوب.',
    scopeHeading: 'خدمات مرسيدس بنز',
    items: [
      'الفحص بالكمبيوتر والمعايرة عبر جهاز Mercedes XENTRY',
      'صيانة نواقل 722.9 7G-Tronic و 725.0 9G-Tronic و 7G/8G-DCT مع المعايرة عبر XENTRY',
      'إصلاح ومعايرة نظام التعليق الهوائي Airmatic',
      'صيانة وتوضيب محركات الديزل والبنزين من فئات OM و M',
      'حلول أعطال فلتر الديزل DPF ونظام AdBlue',
      'الصيانة الدورية والمكابح ونظام التعليق مع عرض سعر مكتوب قبل بدء العمل',
    ],
    faqHeading: 'الأسئلة الشائعة — صيانة مرسيدس في فتحية',
    faqs: [
      {
        q: 'هل أنتم ورشة مستقلة لمرسيدس بنز في فتحية وهل تستخدمون جهاز XENTRY؟',
        a: 'بورصالي أوتو سيرفس ورشة عائلية مستقلة منذ 1986 في المنطقة الصناعية بفتحية (Taşyaka, 264. Sk. Sanayi Sitesi 1/2) وليست وكالة رسمية. نستخدم نظام Mercedes XENTRY للفحص والمعايرة. ساعات العمل: الإثنين–السبت 08:30–19:30، الأحد مغلق.',
      },
      {
        q: 'كيف تتم صيانة نواقل 7G-Tronic و 9G-Tronic و DCT والتسعير؟',
        a: 'نفحص وحدة التحكم عبر XENTRY أولاً ثم نقدم عرض سعر مكتوباً بزيوت وفلاتر مطابقة لمعايير MB BeVo و OEM، ولا نبدأ بالعمل قبل موافقتك.',
      },
      {
        q: 'هل تتوفر خدمة سحب لسيارات مرسيدس في فتحية وغوجيك وأولودينيز؟',
        a: 'نعم، لدينا 3 سيارات سحب تعمل 24/7 في فتحية وغوجيك وأولودينيز ودالامان وكاش وكالكان. اتصل أو أرسل موقعك عبر واتساب على +90 554 881 20 21.',
      },
    ],
    waBtn: 'راسل خبير مرسيدس عبر واتساب',
    waText: 'مرحباً، أرغب في حجز فحص Mercedes XENTRY أو صيانة سيارتي في فتحية.',
    callBtn: 'اتصل الآن: +90 554 881 20 21',
    schemaDesc: 'صيانة مرسيدس بنز في فتحية بجهاز XENTRY وعرض سعر مكتوب قبل التنفيذ.',
    serviceName: 'فحص وصيانة مرسيدس بنز',
  },
};

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const c = COPY[locale] || COPY.tr;

  return buildSEOContract({
    locale,
    path: '/fethiye-mercedes-servisi',
    title: c.title,
    description: c.description,
  });
}

export default async function MercedesServisiPage({ params }) {
  const { locale } = await params;
  const c = COPY[locale] || COPY.tr;
  const waHref = `https://wa.me/905548812021?text=${encodeURIComponent(c.waText)}`;

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: c.serviceName,
      description: c.schemaDesc,
      serviceType: 'Mercedes-Benz Automotive Repair and Diagnostics',
      areaServed: ['Fethiye', 'Göcek', 'Ölüdeniz', 'Dalaman', 'Kaş', 'Kalkan', 'Seydikemer'],
      provider: {
        '@type': 'AutoRepair',
        name: 'Bursalı Oto Servis',
        url: SITE_URL,
        telephone: '+905548812021',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: c.faqs.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      })),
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

          <p style={{ fontSize: '1.2rem', lineHeight: '1.8', marginBottom: '2rem' }}>
            {c.intro}
          </p>

          <h2 style={{ marginBottom: '1rem', color: 'var(--text-light)' }}>{c.scopeHeading}</h2>
          <ul style={{ listStyleType: 'disc', marginInlineStart: '2rem', fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '2.5rem' }}>
            {c.items.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>

          <section style={{ marginTop: '2.5rem', marginBottom: '2.5rem' }}>
            <h2 style={{ marginBottom: '1.25rem', color: 'var(--text-light)' }}>{c.faqHeading}</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {c.faqs.map((item, i) => (
                <div key={i} style={{ padding: '1.25rem', borderRadius: '10px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}>
                  <h3 style={{ color: 'var(--gold)', fontSize: '1.15rem', marginBottom: '0.6rem' }}>{item.q}</h3>
                  <p style={{ margin: 0, lineHeight: '1.7', color: '#e2e8f0' }}>{item.a}</p>
                </div>
              ))}
            </div>
          </section>

          <PremiumWorkshopMatrix locale={locale} showTable={false} />

          <TrustBadges locale={locale} />

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '3rem' }}>
            <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ display: 'flex', alignItems: 'center' }}>
              <span aria-hidden="true" style={{ marginInlineEnd: '8px' }}>💬</span> {c.waBtn}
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
