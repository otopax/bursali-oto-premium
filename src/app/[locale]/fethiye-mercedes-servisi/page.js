import { buildSEOContract } from '@/lib/seo/canonical';
import TrustBadges from '@/components/TrustBadges';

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
    waBtn: 'Mercedes Uzmanına WhatsApp\'tan Sor',
    waText: 'Merhaba, Mercedes aracım için XENTRY teşhis / bakım konusunda yazılı teklif almak istiyorum.',
    callBtn: 'Hemen Ara: 0554 881 20 21',
    schemaName: 'Bursalı Oto Servis - Mercedes Departmanı',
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
    waBtn: 'Ask Mercedes Specialist on WhatsApp',
    waText: 'Hello, I would like a written quote for Mercedes XENTRY diagnostics or servicing in Fethiye.',
    callBtn: 'Call Now: 0554 881 20 21',
    schemaName: 'Bursalı Oto Servis Fethiye - Mercedes Specialist',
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
    waBtn: 'Написать мастеру Mercedes в WhatsApp',
    waText: 'Здравствуйте! Нужна диагностика Mercedes XENTRY или обслуживание в Фетхие.',
    callBtn: 'Позвонить: 0554 881 20 21',
    schemaName: 'Bursalı Oto Servis - Отдел Mercedes (Фетхие)',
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
    waBtn: 'Написати майстру Mercedes у WhatsApp',
    waText: 'Добрий день! Потрібна діагностика Mercedes XENTRY або обслуговування у Фетхіє.',
    callBtn: 'Зателефонувати: 0554 881 20 21',
    schemaName: 'Bursalı Oto Servis - Відділ Mercedes (Фетхіє)',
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
    waBtn: 'راسل خبير مرسيدس عبر واتساب',
    waText: 'مرحباً، أرغب في حجز فحص Mercedes XENTRY أو صيانة سيارتي في فتحية.',
    callBtn: 'اتصل الآن: 0554 881 20 21',
    schemaName: 'بورصالي أوتو سيرفس - قسم مرسيدس فتحية',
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
      '@type': 'AutoRepair',
      name: c.schemaName,
      description: c.schemaDesc,
      telephone: '+90-554-881-20-21',
      priceRange: '₺₺',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Taşyaka Mahallesi, Yeni Sanayi Sitesi, 264. Sokak, No: 1/2',
        addressLocality: 'Fethiye',
        addressRegion: 'Muğla',
        postalCode: '48300',
        addressCountry: 'TR',
      },
      makesOffer: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: c.serviceName,
          },
        },
      ],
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
          <ul style={{ listStyleType: 'disc', marginInlineStart: '2rem', fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '2rem' }}>
            {c.items.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>

          <TrustBadges />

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
