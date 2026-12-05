import { buildSEOContract, SITE_URL } from '@/lib/seo/canonical';
import TrustBadges from '@/components/TrustBadges';
import PremiumWorkshopMatrix from '@/components/PremiumWorkshopMatrix';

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
    faqHeading: 'Sıkça Sorulan Sorular — Fethiye BMW Servisi',
    faqs: [
      {
        q: 'Fethiye\'de BMW yetkili servisi misiniz, hangi cihazla arıza tespiti yapıyorsunuz?',
        a: 'Bursalı Oto Servis, 1986\'dan beri Taşyaka, 264. Sk. Sanayi Sitesi 1/2 adresinde hizmet veren bağımsız bir özel servistir; yetkili bayi değildir. BMW araçlarda atölyemizdeki BMW ISTA teşhis sistemiyle arıza okuma, canlı veri analizi ve adaptasyon işlemleri yapılır. Atölyemiz Pazartesi–Cumartesi 08:30–19:30 arası açıktır; Pazar kapalıdır.',
      },
      {
        q: 'BMW bakım ve ZF şanzıman işlemlerinde parça seçimi ve fiyatlandırma nasıl ilerler?',
        a: 'Önce BMW ISTA ile arıza tespiti ve fiziksel kontrol yapılır, ardından kullanılacak OEM spesifikasyonlu veya güvenilirliği kanıtlanmış parça ve yağ seçenekleriyle işlem öncesi yazılı teklif sunulur. Müşteri onayı alınmadan hiçbir onarım veya parça değişimine başlanmaz.',
      },
      {
        q: 'BMW aracım Fethiye, Göcek veya Ölüdeniz çevresinde arıza yaparsa çekici desteği veriyor musunuz?',
        a: 'Evet. Kendi bünyemizdeki 3 adet çekici ile Fethiye, Göcek, Ölüdeniz, Dalaman, Kaş, Kalkan ve Seydikemer bölgesinde 7/24 yol yardım ve oto kurtarma desteği sağlıyoruz. +90 554 881 20 21 numarasından arayabilir veya WhatsApp\'tan konum paylaşabilirsiniz.',
      },
    ],
    waBtn: 'BMW Uzmanına WhatsApp\'tan Sor',
    waText: 'Merhaba, BMW aracım için ISTA teşhis / bakım konusunda yazılı teklif almak istiyorum.',
    callBtn: 'Hemen Ara: +90 554 881 20 21',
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
    faqHeading: 'Frequently Asked Questions — BMW Service in Fethiye',
    faqs: [
      {
        q: 'Are you an independent BMW workshop in Fethiye and what diagnostic tool do you use?',
        a: 'Bursalı Oto Servis is an independent family-run specialist operating since 1986 at Taşyaka, 264. Sk. Sanayi Sitesi 1/2, 48300 Fethiye/Muğla — not an authorized dealership. We diagnose BMW faults, read live data, and perform adaptations using BMW ISTA directly in our workshop, open Monday to Saturday 08:30–19:30; Sunday closed.',
      },
      {
        q: 'How do parts selection and pricing work for BMW maintenance and ZF gearbox service?',
        a: 'We inspect the vehicle with BMW ISTA first, then provide an upfront written quote listing OEM-spec or proven-reliability fluid and part options. No repair or part replacement begins without your approval.',
      },
      {
        q: 'Can you recover my BMW if it breaks down near Fethiye, Göcek, or Ölüdeniz?',
        a: 'Yes. We operate 3 recovery trucks 24/7 across Fethiye, Göcek, Ölüdeniz, Dalaman, Kaş, Kalkan, and Seydikemer. Call +90 554 881 20 21 or share your location pin on WhatsApp for dispatch.',
      },
    ],
    waBtn: 'Message BMW Specialist on WhatsApp',
    waText: 'Hello, I would like a written quote for BMW ISTA diagnostics or servicing in Fethiye.',
    callBtn: 'Call Now: +90 554 881 20 21',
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
    faqHeading: 'Частые вопросы — сервис BMW в Фетхие',
    faqs: [
      {
        q: 'Какое диагностическое оборудование используется для BMW в Фетхие?',
        a: 'Bursalı Oto Servis — независимый семейный автосервис с 1986 года (Taşyaka, 264. Sk. Sanayi Sitesi 1/2, Фетхие; не официальный дилер). Для BMW мы применяем марочную систему BMW ISTA для чтения ошибок, анализа данных и адаптации. График работы: Пн–Сб 08:30–19:30, воскресенье закрыто.',
      },
      {
        q: 'Как проходит согласование цены и подбор запчастей для BMW и АКПП ZF?',
        a: 'Сначала выполняется диагностика BMW ISTA и осмотр автомобиля, затем мы предоставляем письменную смету с вариантами масел и запчастей по допускам OEM. Работы начинаются только после вашего подтверждения.',
      },
      {
        q: 'Есть ли эвакуатор, если BMW сломался в районе Фетхие, Гёчека или Олюдениза?',
        a: 'Да. У сервиса собственный парк из 3 эвакуаторов 24/7 по маршрутам Фетхие, Гёчек, Олюдениз, Даламан, Каш и Калкан. Позвоните на +90 554 881 20 21 или отправьте геолокацию в WhatsApp.',
      },
    ],
    waBtn: 'Написать мастеру BMW в WhatsApp',
    waText: 'Здравствуйте! Нужна диагностика BMW ISTA или обслуживание BMW в Фетхие.',
    callBtn: 'Позвонить: +90 554 881 20 21',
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
    faqHeading: 'Поширені запитання — сервіс BMW у Фетхіє',
    faqs: [
      {
        q: 'Яке обладнання використовується для діагностики BMW у Фетхіє?',
        a: 'Bursalı Oto Servis — незалежний сімейний сервіс із 1986 року (Taşyaka, 264. Sk. Sanayi Sitesi 1/2, Фетхіє; не офіційний дилер). Для BMW використовуємо систему BMW ISTA для діагностики та адаптацій. Графік: Пн–Сб 08:30–19:30, неділя зачинено.',
      },
      {
        q: 'Як узгоджується вартість ремонту та обслуговування АКПП ZF?',
        a: 'Спочатку проводимо діагностику BMW ISTA та огляд, потім надаємо письмовий кошторис із варіантами деталей і олив за допусками OEM. Роботи починаються лише після вашого погодження.',
      },
      {
        q: 'Чи працює евакуатор у Фетхіє, Гечеку та Олюденізі?',
        a: 'Так, власний парк із 3 евакуаторів працює 24/7 у Фетхіє, Гечеку, Олюденізі, Даламані, Каші та Калкані. Телефонуйте +90 554 881 20 21 або надсилайте геолокацію у WhatsApp.',
      },
    ],
    waBtn: 'Написати майстру BMW у WhatsApp',
    waText: 'Добрий день! Потрібна діагностика BMW ISTA або обслуговування BMW у Фетхіє.',
    callBtn: 'Зателефонувати: +90 554 881 20 21',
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
    faqHeading: 'الأسئلة الشائعة — صيانة BMW في فتحية',
    faqs: [
      {
        q: 'ما جهاز الفحص المستخدم لسيارات BMW في ورشتكم بفتحية؟',
        a: 'بورصالي أوتو سيرفس ورشة عائلية مستقلة منذ 1986 في المنطقة الصناعية بفتحية (Taşyaka, 264. Sk. Sanayi Sitesi 1/2) وليست وكالة رسمية. نستخدم نظام BMW ISTA لقراءة الأعطال والبيانات الحية والمعايرة. ساعات العمل: الإثنين–السبت 08:30–19:30، الأحد مغلق.',
      },
      {
        q: 'كيف يتم التسعير واختيار القطع لصيانة BMW وناقل الحركة ZF؟',
        a: 'نبدأ بالفحص عبر BMW ISTA ثم نقدم عرض سعر مكتوباً بخيارات القطع والزيوت المطابقة لمواصفات OEM، ولا نبدأ بأي عمل قبل موافقتك.',
      },
      {
        q: 'هل تتوفر خدمة سحب لسيارات BMW في فتحية وغوجيك وأولودينيز؟',
        a: 'نعم، نمتلك 3 سيارات سحب تعمل على مدار الساعة في فتحية وغوجيك وأولودينيز ودالامان وكاش وكالكان. اتصل أو أرسل موقعك عبر واتساب على +90 554 881 20 21.',
      },
    ],
    waBtn: 'راسل خبير BMW عبر واتساب',
    waText: 'مرحباً، أرغب في حجز فحص BMW ISTA أو صيانة سيارتي في فتحية.',
    callBtn: 'اتصل الآن: +90 554 881 20 21',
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
      '@type': 'Service',
      name: c.serviceName,
      description: c.schemaDesc,
      serviceType: 'BMW Automotive Repair and Diagnostics',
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
