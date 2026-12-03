import Link from 'next/link';
import { buildSEOContract } from '@/lib/seo/canonical';

const COPY = {
  tr: {
    title: 'Porsche, Mercedes, BMW, Audi Özel Servis Fethiye | Bursalı Oto',
    description: 'Fethiye\'de Porsche, Mercedes, BMW, Audi ve Land Rover için PIWIS, ODIS, ISTA, XENTRY cihazlarıyla arıza tespiti, bakım ve işlem öncesi yazılı teklif.',
    h1: 'Fethiye Özel Servis (Porsche & Alman Grubu)',
    leadStrong: 'Evet, Fethiye\'de Porsche, BMW, Mercedes, Audi ve Land Rover araçlara özel servis hizmeti veriyoruz.',
    leadRest: ' 1986\'dan beri babadan oğula süren bir servis olarak PIWIS, ODIS, ISTA ve XENTRY gibi marka cihazlarıyla önce arızayı buluyor, işe başlamadan yazılı teklif sunuyoruz.',
    intro: 'Fethiye bölgesinde Porsche, Mercedes-Benz, BMW, Audi, Volkswagen ve Land Rover araçların arıza tespiti, otomatik şanzıman bakımı ve mekanik onarımları konusunda uzmanlaşmış bağımsız bir özel servisiz.',
    diagHeading: 'Marka Cihazlarıyla Arıza Tespiti',
    diagText: 'Modern araçların elektronik ve şanzıman kontrol üniteleri marka özelinde teşhis ister. Servisimizde Porsche için PIWIS, VAG grubu (Audi, VW, SEAT, Škoda) için ODIS, BMW için ISTA ve Mercedes-Benz için XENTRY sistemlerini kullanıyoruz.',
    whatHeading: 'Neler Yapıyoruz?',
    items: [
      'Ağır mekanik onarım ve motor revizyonu (işlem öncesi yazılı teklif ve onayınızla)',
      'ZF, PDK, DSG, 7G/9G-Tronic otomatik şanzıman bakımı ve cihazlı adaptasyon',
      'Havalı süspansiyon (Air Suspension / Airmatic) arıza onarımı ve kalibrasyonu',
      'OEM spesifikasyonuna uygun veya güvenilirliği kanıtlanmış parça ve yağ kullanımı',
      'Elektronik beyin teşhisi, kodlama ve servis kalibrasyonu',
    ],
    faqHeading: 'Sıkça Sorulan Sorular (SSS)',
    faqs: [
      {
        q: 'Fethiye\'de Porsche\'a kim bakar?',
        a: 'Fethiye\'de Porsche marka araçlara Bursalı Oto Servis olarak bakıyoruz. Porsche PIWIS cihazıyla teşhis yapıyor, PDK/Tiptronic bakımını ve mekanik onarımları tespitten sonra gerçekleştiriyoruz.',
      },
      {
        q: 'Ustanızın tecrübesi nedir?',
        a: 'Bursalı Oto, 1986\'dan beri babadan oğula devreden bir aile servisidir. Biriken ustalığı güncel marka cihazlarıyla ikinci kuşak olarak sürdürüyoruz.',
      },
      {
        q: 'Hangi parça ve yağları kullanıyorsunuz?',
        a: 'OEM spesifikasyonuna uygun veya güvenilirliği kanıtlanmış yedek parça ve onaylı yağlar kullanıyor, seçenekleri ve garanti koşullarını işe göre yazılı olarak bildiriyoruz.',
      },
    ],
    callBtn: 'Hemen Uzmana Danış: 0554 881 20 21',
    homeBtn: 'Ana Sayfaya Dön',
    schemaName: 'Bursalı Oto Servis - Porsche & Alman Grubu Departmanı',
    schemaDesc: 'Fethiye Porsche, BMW, Mercedes, Audi özel servisi. PIWIS, ODIS, ISTA ve XENTRY ile teşhis ve yazılı teklif.',
    serviceName: 'Porsche ve Alman Grubu Özel Servis',
  },
  en: {
    title: 'Porsche, Mercedes, BMW, Audi Specialist Fethiye | Bursali Oto',
    description: 'Independent specialist in Fethiye for Porsche, Mercedes, BMW, Audi & Land Rover using PIWIS, ODIS, ISTA, and XENTRY diagnostics with written quotes.',
    h1: 'Fethiye Specialist Service (Porsche & German Marques)',
    leadStrong: 'Yes, we service Porsche, BMW, Mercedes, Audi, and Land Rover vehicles in Fethiye as an independent specialist.',
    leadRest: ' Operating since 1986 as a family-run workshop, we use dedicated brand systems (PIWIS, ODIS, ISTA, XENTRY) to diagnose faults first and provide a clear written quote before work begins.',
    intro: 'In the Fethiye, Göcek, Kalkan, and Kaş region, we focus on accurate diagnostics, automatic gearbox servicing, and heavy mechanical work for Porsche, Mercedes-Benz, BMW, Audi, Volkswagen, and Land Rover.',
    diagHeading: 'Brand-Specific Diagnostic Systems',
    diagText: 'Complex ECUs and transmission modules cannot be guessed at. In our workshop we run Porsche PIWIS, VAG ODIS (Audi, VW, SEAT, Škoda), BMW ISTA, and Mercedes XENTRY directly on site.',
    whatHeading: 'What We Do',
    items: [
      'Engine diagnostics, mechanical overhauls, and scheduled maintenance with upfront written quotes',
      'ZF, PDK, DSG, and 7G/9G-Tronic gearbox fluid servicing with post-service diagnostic adaptation',
      'Air suspension / Airmatic diagnostics, repair, and height calibration',
      'OEM-spec or proven aftermarket parts and approved transmission fluids selected transparently with you',
      'Control module diagnostics, coding, and calibration',
    ],
    faqHeading: 'Frequently Asked Questions',
    faqs: [
      {
        q: 'Who services Porsche vehicles in Fethiye?',
        a: 'Bursalı Oto Servis provides independent Porsche servicing in Fethiye using Porsche PIWIS diagnostics for Cayenne, Macan, Panamera, and sports models.',
      },
      {
        q: 'How long has your workshop been operating?',
        a: 'Our family workshop has operated continuously in Fethiye since 1986, combining second-generation hands-on experience with modern brand diagnostic equipment.',
      },
      {
        q: 'What parts and fluids do you use?',
        a: 'We use OEM-spec or proven-quality parts and exact manufacturer-spec oils. Part options and job-specific warranty terms are stated clearly in your written quote before work begins.',
      },
    ],
    callBtn: 'Call Specialist: 0554 881 20 21',
    homeBtn: 'Back to Home',
    schemaName: 'Bursalı Oto Servis Fethiye - Porsche & German Specialist',
    schemaDesc: 'Independent Porsche, BMW, Mercedes, Audi specialist in Fethiye with PIWIS, ODIS, ISTA and XENTRY.',
    serviceName: 'Porsche & German Vehicle Diagnostics',
  },
  ru: {
    title: 'Сервис Porsche, Mercedes, BMW, Audi в Фетхие | Bursalı Oto',
    description: 'Специализированный сервис Porsche, Mercedes, BMW, Audi и Land Rover в Фетхие: диагностика PIWIS, ODIS, ISTA, XENTRY, смета до начала работ.',
    h1: 'Сервис Porsche и немецких авто в Фетхие',
    leadStrong: 'Да, в Фетхие мы обслуживаем Porsche, BMW, Mercedes, Audi и Land Rover на базе специализированного автосервиса.',
    leadRest: ' Работаем как семейная мастерская с 1986 года: сначала выполняем точную диагностику системами PIWIS, ODIS, ISTA и XENTRY, а затем предоставляем письменную смету.',
    intro: 'Для владельцев Porsche, Mercedes-Benz, BMW, Audi, Volkswagen и Land Rover в Фетхие, Гёджеке, Каше и Калкане мы выполняем диагностику, сервис АКПП и сложный механический ремонт.',
    diagHeading: 'Диагностика марочными системами',
    diagText: 'В нашей мастерской установлены профильные комплексы: PIWIS для Porsche, ODIS для группы VAG, ISTA для BMW и XENTRY для Mercedes-Benz.',
    whatHeading: 'Основные направления работ',
    items: [
      'Капитальный ремонт двигателей и сложная механика по письменной смете',
      'Обслуживание АКПП ZF, PDK, DSG, 7G/9G-Tronic с адаптацией сканером',
      'Ремонт и калибровка пневмоподвески (Airmatic / Air Suspension)',
      'Использование деталей и масел качества OEM или проверенных брендов с согласованием',
      'Диагностика блоков управления, кодирование и калибровка',
    ],
    faqHeading: 'Частые вопросы (FAQ)',
    faqs: [
      {
        q: 'Кто обслуживает Porsche в Фетхие?',
        a: 'В Фетхие мы обслуживаем Porsche в сервисе Bursalı Oto с применением марочного комплекса Porsche PIWIS (включая PDK и пневмоподвеску).',
      },
      {
        q: 'Какой опыт у мастеров?',
        a: 'Семейный автосервис работает в Фетхие с 1986 года — второе поколение мастеров сочетает практику с современными сканерами.',
      },
      {
        q: 'Какие запчасти и масла вы используете?',
        a: 'Мы применяем запчасти и жидкости спецификации OEM или проверенных производителей; выбор вариантов и условия гарантии фиксируются письменно до старта.',
      },
    ],
    callBtn: 'Позвонить мастеру: 0554 881 20 21',
    homeBtn: 'На главную',
    schemaName: 'Bursalı Oto Servis - Отдел Porsche и немецких авто',
    schemaDesc: 'Сервис Porsche, BMW, Mercedes и Audi в Фетхие с диагностикой PIWIS, ODIS, ISTA и XENTRY.',
    serviceName: 'Диагностика и ремонт Porsche и немецких авто',
  },
  uk: {
    title: 'Сервіс Porsche, Mercedes, BMW, Audi у Фетхіє | Bursalı Oto',
    description: 'Спеціалізований сервіс Porsche, Mercedes, BMW, Audi та Land Rover у Фетхіє: діагностика PIWIS, ODIS, ISTA, XENTRY, кошторис до старту робіт.',
    h1: 'Сервіс Porsche та німецьких авто у Фетхіє',
    leadStrong: 'Так, у Фетхіє ми обслуговуємо Porsche, BMW, Mercedes, Audi та Land Rover.',
    leadRest: ' Працюємо як сімейний сервіс з 1986 року: спершу проводимо діагностику на обладнанні PIWIS, ODIS, ISTA та XENTRY, а потім надаємо письмову пропозицію.',
    intro: 'Для власників Porsche, Mercedes-Benz, BMW, Audi, Volkswagen і Land Rover у Фетхіє, Геджеку, Каші та Калкані виконуємо точну діагностику, сервіс АКПП і ремонт двигунів.',
    diagHeading: 'Діагностика марочним обладнанням',
    diagText: 'У нашій майстерні працюють профільні комплекси: PIWIS для Porsche, ODIS для VAG, ISTA для BMW та XENTRY для Mercedes-Benz.',
    whatHeading: 'Наші послуги',
    items: [
      'Складна механіка та ремонт двигунів за письмовим кошторисом',
      'Сервіс АКПП ZF, PDK, DSG, 7G/9G-Tronic з адаптацією після заміни оливи',
      'Ремонт та калібрування пневмопідвіски (Airmatic / Air Suspension)',
      'Деталі та оливи рівня OEM або перевірених виробників за погодженням із клієнтом',
      'Діагностика електронних блоків, кодування та калібрування',
    ],
    faqHeading: 'Часті запитання (FAQ)',
    faqs: [
      {
        q: 'Хто обслуговує Porsche у Фетхіє?',
        a: 'Ми обслуговуємо Porsche у сервісі Bursalı Oto у Фетхіє з використанням сканера Porsche PIWIS (зокрема PDK та пневмопідвіски).',
      },
      {
        q: 'Який досвід вашого сервісу?',
        a: 'Сімейний автосервіс працює у Фетхіє з 1986 року, поєднуючи досвід другого покоління з марочним обладнанням.',
      },
      {
        q: 'Які запчастини та оливи використовуються?',
        a: 'Використовуємо деталі й оливи стандартів OEM або перевірених брендів; варіанти та умови гарантії фіксуються письмово до початку робіт.',
      },
    ],
    callBtn: 'Зателефонувати: 0554 881 20 21',
    homeBtn: 'На головну',
    schemaName: 'Bursalı Oto Servis - Відділ Porsche та німецьких авто',
    schemaDesc: 'Сервіс Porsche, BMW, Mercedes та Audi у Фетхіє з діагностикою PIWIS, ODIS, ISTA і XENTRY.',
    serviceName: 'Діагностика та ремонт Porsche',
  },
  ar: {
    title: 'صيانة بورش ومرسيدس وبي إم دبليو وآودي في فتحية | بورصالي أوتو',
    description: 'مركز متخصص لصيانة بورش ومرسيدس وبي إم دبليو وآودي ولاند روفر في فتحية بأجهزة PIWIS و ODIS و ISTA و XENTRY مع عرض سعر مكتوب.',
    h1: 'صيانة السيارات الألمانية وبورش في فتحية',
    leadStrong: 'نعم، نخدم في فتحية سيارات بورش وبي إم دبليو ومرسيدس وآودي ولاند روفر.',
    leadRest: ' نعمل كمركز عائلي منذ 1986، ونبدأ بالفحص الدقيق عبر أجهزة PIWIS و ODIS و ISTA و XENTRY ثم نقدّم عرض سعر مكتوباً قبل البدء.',
    intro: 'نوفر في فتحية وغوجيك وكالكان وكاش فحص الأعطال الدقيق وصيانة نواقل الحركة الأوتوماتيكية والإصلاحات الميكانيكية المتقدمة للسيارات الأوروبية.',
    diagHeading: 'أجهزة الفحص المخصصة لكل علامة',
    diagText: 'نستخدم في ورشتنا جهاز PIWIS لبورش، وODIS لمجموعة فولكس فاغن وآودي، وISTA لـ BMW، وXENTRY لمرسيدس بنز.',
    whatHeading: 'ماذا نقدم؟',
    items: [
      'إصلاح الأعطال الميكانيكية وتوضيب المحركات بعد عرض سعر مكتوب',
      'صيانة نواقل ZF و PDK و DSG و 7G/9G-Tronic مع المعايرة الإلكترونية',
      'صيانة ومعايرة نظام التعليق الهوائي (Airmatic / Air Suspension)',
      'استخدام قطع غيار وزيوت وفق مواصفات OEM أو بدائل موثوقة بالاتفاق المسبق',
      'فحص وحدات التحكم الإلكترونية والبرمجة والمعايرة',
    ],
    faqHeading: 'الأسئلة الشائعة',
    faqs: [
      {
        q: 'من يخدم سيارات بورش في فتحية؟',
        a: 'يقدم مركز بورصالي أوتو في فتحية صيانة وفحص سيارات بورش عبر جهاز Porsche PIWIS بما يشمل نواقل PDK والتعليق الهوائي.',
      },
      {
        q: 'ما هي خبرة الورشة؟',
        a: 'ورشة عائلية متواصلة في فتحية منذ 1986، تجمع خبرة الجيل الثاني مع أجهزة الفحص الحديثة.',
      },
      {
        q: 'ما نوع القطع والزيوت المستخدمة؟',
        a: 'نستخدم قطعاً وزيوتاً مطابقة لمواصفات OEM أو عالية الموثوقية، وتُذكر الخيارات وشروط الضمان خطياً في العرض قبل البدء.',
      },
    ],
    callBtn: 'استشر المختص الآن: 0554 881 20 21',
    homeBtn: 'العودة للرئيسية',
    schemaName: 'بورصالي أوتو سيرفس - قسم بورش والسيارات الألمانية',
    schemaDesc: 'صيانة بورش ومرسيدس وبي إم دبليو وآودي في فتحية بأجهزة PIWIS و ODIS و ISTA و XENTRY.',
    serviceName: 'فحص وصيانة بورش والسيارات الألمانية',
  },
};

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const c = COPY[locale] || COPY.tr;

  return buildSEOContract({
    locale,
    path: '/porsche-mercedes-ozel-servis',
    title: c.title,
    description: c.description,
  });
}

export default async function PorscheMercedesPage({ params }) {
  const { locale } = await params;
  const c = COPY[locale] || COPY.tr;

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

          <h2 style={{ marginBottom: '1rem', color: 'var(--text-light)' }}>{c.diagHeading}</h2>
          <p style={{ fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '2rem' }}>
            {c.diagText}
          </p>

          <h2 style={{ marginBottom: '1rem', color: 'var(--text-light)' }}>{c.whatHeading}</h2>
          <ul style={{ listStyleType: 'disc', marginInlineStart: '2rem', fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '2rem' }}>
            {c.items.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>

          <h2 style={{ marginBottom: '1.5rem', color: 'var(--gold)', marginTop: '2rem' }}>{c.faqHeading}</h2>
          <div className="faq-section" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '3rem' }}>
            {c.faqs.map((item, i) => (
              <div key={i}>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>{item.q}</h3>
                <p style={{ color: 'var(--text-muted)' }}>{item.a}</p>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '2rem' }}>
            <a href="tel:+905548812021" className="btn btn-primary">{c.callBtn}</a>
            <Link href={`/${locale}`} className="btn btn-gold">{c.homeBtn}</Link>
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
