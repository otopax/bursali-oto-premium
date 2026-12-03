import { buildSEOContract } from '@/lib/seo/canonical';
import TrustBadges from '@/components/TrustBadges';

const COPY = {
  tr: {
    title: 'Fethiye BMW Özel Servisi | BMW ISTA Teşhis & Bakım | Bursalı Oto',
    description: 'Fethiye\'de BMW araçlarınız için ISTA marka cihazıyla arıza tespiti, ZF şanzıman bakımı, motor revizyonu ve işlem öncesi yazılı teklif.',
    h1: 'Fethiye BMW Özel Servisi',
    leadStrong: 'Evet, Fethiye\'de BMW araçlara özel, atölyemizdeki BMW ISTA marka cihazı ile bakım ve onarım hizmeti veriyoruz.',
    leadRest: ' Bursalı Oto Servis olarak 1986\'dan beri süren aile ustalığımızla BMW N ve B serisi motor sorunları, ZF 6HP/8HP şanzıman bakımları ve elektronik arızaları noktasal olarak çözüyoruz.',
    intro: 'BMW aracınızı deneme-yanılma yöntemlerine bırakmayın. BMW ISTA arıza tespit sistemi ile sorunu doğrudan belirliyor; OEM spesifikasyonlu parça ve yağ seçimini sizinle netleştirip işe başlamadan yazılı teklif sunuyoruz.',
    scopeHeading: 'Hizmet Kapsamımız',
    items: [
      'BMW ISTA ile arıza tespiti, kodlama ve servis sıfırlama',
      'ZF 6HP/8HP ve FWD Aisin / 7DCT300 şanzıman yağı, karter-filtre bakımı ve ISTA adaptasyonu',
      'N13, N20, B38, B48 ve B58 motorlarda zincir, soğutma ve motor revizyonu',
      'Vanos ve Valvetronic arızalarının tespiti ve onarımı',
      'F ve G kasa modellerde elektrik ve beyin arıza çözümleri',
    ],
    waBtn: 'BMW Uzmanına WhatsApp\'tan Sor',
    waText: 'Merhaba, BMW aracım için ISTA teşhis / bakım konusunda yazılı teklif almak istiyorum.',
    callBtn: 'Hemen Ara: 0554 881 20 21',
    schemaName: 'Bursalı Oto Servis - BMW Departmanı',
    schemaDesc: 'Fethiye BMW Özel Servisi. BMW ISTA cihazıyla arıza tespiti, ZF şanzıman bakımı ve işlem öncesi yazılı teklif.',
    serviceName: 'BMW Özel Servis ve ISTA Arıza Tespiti',
  },
  en: {
    title: 'Fethiye BMW Specialist Service | ISTA Diagnostics | Bursali Oto',
    description: 'Independent BMW specialist in Fethiye with BMW ISTA diagnostics, ZF 6HP/8HP transmission care, engine rebuilds, and written quotes before any work.',
    h1: 'Fethiye BMW Specialist Service',
    leadStrong: 'Yes, we provide dedicated BMW maintenance and repair in Fethiye using BMW ISTA diagnostics in our workshop.',
    leadRest: ' With family craftsmanship since 1986, we solve BMW N and B series engine faults, ZF 6HP/8HP gearbox servicing, and electrical issues accurately.',
    intro: 'Do not leave your BMW to trial-and-error guesswork. Using BMW ISTA, we pinpoint the root cause first, align with you on OEM-spec parts and fluids, and send a written quote before starting any work.',
    scopeHeading: 'Scope of BMW Services',
    items: [
      'BMW ISTA diagnostics, coding, and service interval resets',
      'ZF 6HP/8HP and FWD Aisin / 7DCT300 oil & pan-filter service with ISTA adaptation',
      'N13, N20, B38, B48 & B58 timing chain, cooling system, and engine overhauls',
      'Vanos and Valvetronic fault diagnostics and repair',
      'F and G chassis electrical and control module troubleshooting',
    ],
    waBtn: 'Message BMW Specialist on WhatsApp',
    waText: 'Hello, I would like a written quote for BMW ISTA diagnostics or servicing in Fethiye.',
    callBtn: 'Call Now: 0554 881 20 21',
    schemaName: 'Bursalı Oto Servis Fethiye - BMW Specialist',
    schemaDesc: 'Independent BMW specialist in Fethiye with BMW ISTA diagnostics, ZF transmission service and upfront written quotes.',
    serviceName: 'BMW Specialist Diagnostics & Repair',
  },
  ru: {
    title: 'Спецсервис BMW в Фетхие | Диагностика ISTA | Bursalı Oto',
    description: 'Профессиональный сервис BMW в Фетхие на оборудовании BMW ISTA: обслуживание АКПП ZF 6HP/8HP, ремонт двигателей N/B серий, смета до начала работ.',
    h1: 'Специализированный сервис BMW в Фетхие',
    leadStrong: 'Да, в Фетхие мы обслуживаем и ремонтируем автомобили BMW с использованием марочного комплекса BMW ISTA.',
    leadRest: ' Работаем с 1986 года: точно устраняем неисправности двигателей серий N и B, обслуживаем АКПП ZF 6HP/8HP и решаем сложные задачи по электрике.',
    intro: 'С помощью BMW ISTA мы определяем точную причину неисправности без метода проб и ошибок, согласовываем детали и жидкости по допускам OEM и выдаём письменную смету до начала ремонта.',
    scopeHeading: 'Основные услуги для BMW',
    items: [
      'Компьютерная диагностика и сервисный сброс в BMW ISTA',
      'Замена масла и поддона-фильтра АКПП ZF 6HP/8HP, Aisin / 7DCT300 с адаптацией в ISTA',
      'Обслуживание системы охлаждения, цепи ГРМ и ремонт двигателей N13, N20, B38, B48, B58',
      'Диагностика и ремонт систем Vanos и Valvetronic',
      'Поиск и устранение неисправностей электроники кузовов F и G',
    ],
    waBtn: 'Написать мастеру BMW в WhatsApp',
    waText: 'Здравствуйте! Нужна диагностика BMW ISTA или обслуживание BMW в Фетхие.',
    callBtn: 'Позвонить: 0554 881 20 21',
    schemaName: 'Bursalı Oto Servis - Отдел BMW (Фетхие)',
    schemaDesc: 'Спецсервис BMW в Фетхие: диагностика BMW ISTA, сервис АКПП ZF и письменная смета.',
    serviceName: 'Диагностика и ремонт BMW',
  },
  uk: {
    title: 'Спецсервіс BMW у Фетхіє | Діагностика ISTA | Bursalı Oto',
    description: 'Спеціалізований сервіс BMW у Фетхіє з обладнанням BMW ISTA: обслуговування АКПП ZF 6HP/8HP, двигуни N/B серій, письмовий кошторис до старту.',
    h1: 'Спеціалізований сервіс BMW у Фетхіє',
    leadStrong: 'Так, у Фетхіє ми обслуговуємо та ремонтуємо автомобілі BMW за допомогою марочного комплексу BMW ISTA.',
    leadRest: ' Сімейний досвід з 1986 року: точно усуваємо несправності двигунів N та B серій, обслуговуємо АКПП ZF 6HP/8HP та електроніку.',
    intro: 'За допомогою BMW ISTA ми визначаємо першопричину несправності без зайвих витрат, погоджуємо деталі та оливи OEM і надаємо письмову пропозицію до початку робіт.',
    scopeHeading: 'Основні послуги для BMW',
    items: [
      'Діагностика та сервісні процедури в BMW ISTA',
      'Заміна оливи й піддона-фільтра АКПП ZF 6HP/8HP та адаптація в ISTA',
      'Система охолодження, ланцюг ГРМ та ремонт двигунів N13, N20, B38, B48, B58',
      'Діагностика та ремонт систем Vanos і Valvetronic',
      'Ремонт електроніки та блоків керування кузовів F і G',
    ],
    waBtn: 'Написати майстру BMW у WhatsApp',
    waText: 'Добрий день! Потрібна діагностика BMW ISTA або обслуговування BMW у Фетхіє.',
    callBtn: 'Зателефонувати: 0554 881 20 21',
    schemaName: 'Bursalı Oto Servis - Відділ BMW (Фетхіє)',
    schemaDesc: 'Спецсервіс BMW у Фетхіє: діагностика BMW ISTA та обслуговування АКПП ZF.',
    serviceName: 'Діагностика та ремонт BMW',
  },
  ar: {
    title: 'صيانة BMW في فتحية | فحص BMW ISTA | بورصالي أوتو',
    description: 'خدمة متخصصة لسيارات BMW في فتحية بجهاز الفحص BMW ISTA، صيانة نواقل ZF 6HP/8HP والمحركات مع عرض سعر مكتوب قبل العمل.',
    h1: 'مركز صيانة BMW المتخصص في فتحية',
    leadStrong: 'نعم، نقدم في فتحية خدمة صيانة وإصلاح سيارات BMW باستخدام جهاز الفحص المخصص BMW ISTA في ورشتنا.',
    leadRest: ' بخبرة عائلية منذ 1986، نعالج أعطال محركات N و B وصيانة نواقل ZF 6HP/8HP والمشاكل الإلكترونية بدقة.',
    intro: 'نحدد سبب العطل مباشرة عبر نظام BMW ISTA دون تخمين، وننسق معك اختيار القطع والزيوت بمواصفات OEM مع تقديم عرض سعر مكتوب قبل بدء العمل.',
    scopeHeading: 'نطاق خدمات BMW',
    items: [
      'فحص الأعطال والبرمجة وإعادة ضبط الصيانة عبر BMW ISTA',
      'تغيير زيت وفلتر كارتير ناقل ZF 6HP/8HP ومعايرة القابض عبر ISTA',
      'صيانة نظام التبريد وسلسلة التوقيت وتوضيب محركات N13 و N20 و B38 و B48 و B58',
      'تشخيص وإصلاح أنظمة Vanos و Valvetronic',
      'حلول الأعطال الإلكترونية ووحدات التحكم لفئات F و G',
    ],
    waBtn: 'راسل خبير BMW عبر واتساب',
    waText: 'مرحباً، أرغب في حجز فحص BMW ISTA أو صيانة سيارتي في فتحية.',
    callBtn: 'اتصل الآن: 0554 881 20 21',
    schemaName: 'بورصالي أوتو سيرفس - قسم BMW فتحية',
    schemaDesc: 'صيانة BMW في فتحية بجهاز BMW ISTA مع عرض سعر مكتوب قبل التنفيذ.',
    serviceName: 'فحص وصيانة BMW',
  },
};

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const c = COPY[locale] || COPY.tr;

  return buildSEOContract({
    locale,
    path: '/fethiye-bmw-servisi',
    title: c.title,
    description: c.description,
  });
}

export default async function BmwServisiPage({ params }) {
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
