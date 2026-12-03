import Link from 'next/link';
import { buildSEOContract, SITE_URL } from '@/lib/seo/canonical';
import { businessData } from '@/lib/business';

const COPY = {
  tr: {
    title: 'Hakkımızda | Bursalı Oto Servis Fethiye',
    description: '1986\'dan beri babadan oğula süren ustalıkla Fethiye Yeni Sanayi Sitesi\'nde özel oto servis ve 7/24 çekici hizmeti.',
    homeLabel: 'Ana Sayfa',
    crumbLabel: 'Hakkımızda',
    h1: 'Bursalı Oto Servis Fethiye Hakkında',
    lead: 'Bursalı Oto Servis, Fethiye Yeni Sanayi Sitesi 264. Sokak No: 1/2 adresinde 1986\'dan beri babadan oğula süren aile ustalığını marka teşhis cihazlarıyla sürdüren bağımsız özel servistir.',
    storyHeading: 'Hikayemiz ve Uzmanlığımız',
    storyText: '1986 yılında kurulan aile mesleğimizi ikinci kuşak olarak şeffaf, ölçülebilir ve yazılı teklifli bir özel servis yapısına taşıdık. Deneme-yanılma yerine marka diagnostik cihazlarıyla arızayı önce tespit ediyor, sonra müşterimizle birlikte parça/bakım planını onaylayıp işleme başlıyoruz.',
    equipHeading: 'Atölyemizdeki Marka Cihazları',
    equips: [
      { title: 'BMW ISTA & Mercedes XENTRY:', text: 'BMW, Mini ve Mercedes-Benz modellerinde diagnostik, canlı veri, kodlama ve şanzıman adaptasyonu.' },
      { title: 'VAG ODIS & Porsche PIWIS:', text: 'Audi, Volkswagen, SEAT, Škoda ve Porsche modellerde noktasal teşhis ve DSG/PDK kalibrasyonu.' },
      { title: 'DIAGBOX, GDS2, CLIP, VIDA, SDD/PATHFINDER:', text: 'Peugeot, Citroën, Opel, Renault, Volvo ve Land Rover modelleri için marka sistemleriyle kontrol.' },
      { title: 'OEM Spesifikasyonlu Şanzıman Bakımı:', text: 'Şanzıman koduna özel yağ ve karter-filtre/harici filtre bakımı sonrası cihazla sıcaklık ayarı ve adaptasyon.' },
    ],
    policyHeading: 'Şeffaflık ve Çalışma Prensibimiz',
    policyText: 'OEM spesifikasyonuna uygun veya güvenilirliği kanıtlanmış yedek parça kullanır, seçilen parçayı ve tutarı işe başlamadan yazılı teklif halinde paylaşırız. Siz onaylamadan işlem başlatılmaz; garanti kapsamı yapılan işe ve parçaya göre yazılı olarak belirtilir.',
    areaHeading: 'Hizmet Bölgelerimiz (7/24 Çekici ile)',
    areaText: 'Fethiye Merkez başta olmak üzere Göcek, Ölüdeniz, Seydikemer, Ortaca, Dalaman, Kaş ve Kalkan hattında bünyemizdeki 3 adet donanımlı çekici ile 7/24 yol yardım ve nakil desteği sağlıyoruz.',
    contactBtn: 'WhatsApp ile Ulaş',
    pricingBtn: 'Fiyat Politikamız',
    faqHeading: 'Sık Sorulan Sorular',
  },
  en: {
    title: 'About Us | Bursali Auto Repair Fethiye',
    description: 'Family-run independent auto repair in Fethiye since 1986. Brand diagnostic equipment, automatic gearbox care, upfront written quotes & 24/7 recovery.',
    homeLabel: 'Home',
    crumbLabel: 'About Us',
    h1: 'About Bursali Auto Repair Fethiye',
    lead: 'Bursalı Oto Servis is a family-run independent workshop in Fethiye Yeni Sanayi Sitesi (264. Sokak No: 1/2), continuing our father-to-son craft since 1986 with dedicated brand diagnostic systems.',
    storyHeading: 'Our Story & Approach',
    storyText: 'Founded in 1986, our second-generation workshop replaces guesswork with accurate diagnostics and clear communication. We inspect the fault with brand-specific equipment first, review OEM-spec part and fluid options with you, and issue a written quote before starting any work.',
    equipHeading: 'Diagnostic Equipment in Our Workshop',
    equips: [
      { title: 'BMW ISTA & Mercedes XENTRY:', text: 'Live data, fault diagnosis, coding, and transmission adaptation for BMW, Mini, and Mercedes-Benz.' },
      { title: 'VAG ODIS & Porsche PIWIS:', text: 'Dedicated diagnostics and DSG/S-Tronic/PDK calibration for Audi, VW, SEAT, Škoda, and Porsche.' },
      { title: 'DIAGBOX, GDS2, CLIP, VIDA, SDD/PATHFINDER:', text: 'Brand diagnostic coverage for Peugeot, Citroën, Opel, Renault, Volvo, and Land Rover.' },
      { title: 'OEM-Spec Transmission Care:', text: 'VIN-matched oil & filter service followed by temperature-checked level calibration and adaptation.' },
    ],
    policyHeading: 'Written Quotes & Transparency',
    policyText: 'We work with OEM-spec or proven-quality parts and explain the options openly. Nothing starts without your approval of our written quote, and warranty scope is stated clearly in writing based on the specific job.',
    areaHeading: 'Coverage Area (With 24/7 Recovery)',
    areaText: 'From our Fethiye base, we serve Fethiye, Göcek, Ölüdeniz, Seydikemer, Ortaca, Dalaman, Kaş, and Kalkan with our own fleet of 3 equipped recovery trucks.',
    contactBtn: 'Message on WhatsApp',
    pricingBtn: 'Pricing Policy',
    faqHeading: 'Frequently Asked Questions',
    faqs: [
      {
        question: 'Since when has Bursalı Oto been operating?',
        answer: 'We have operated in Fethiye since 1986 as a second-generation family workshop, speaking Turkish, English, Russian, Ukrainian, and Arabic.',
      },
      {
        question: 'Do you start work before sharing the price?',
        answer: 'No. We diagnose the issue first and send you a written quote via WhatsApp or in person. Work begins only after your confirmation.',
      },
      {
        question: 'Which areas does your 24/7 tow truck cover?',
        answer: 'Our 3 recovery vehicles cover Fethiye, Göcek, Ölüdeniz, Seydikemer, Ortaca, Dalaman, Kaş, and Kalkan.',
      },
    ],
  },
  ru: {
    title: 'О нас | Bursalı Oto Servis Фетхие',
    description: 'Семейный независимый автосервис в Фетхие с 1986 года: марочное оборудование, обслуживание АКПП, письменная смета до ремонта и эвакуатор 24/7.',
    homeLabel: 'Главная',
    crumbLabel: 'О нас',
    h1: 'О сервисе Bursalı Oto Servis Фетхие',
    lead: 'Bursalı Oto Servis — независимый семейный автосервис в Фетхие (Yeni Sanayi Sitesi, 264. Sk. No: 1/2), работающий с 1986 года и оснащённый марочными диагностическими комплексами.',
    storyHeading: 'Наша история и подход',
    storyText: 'Основанный в 1986 году семейный сервис сегодня ведёт второе поколение мастеров. Вместо метода проб и ошибок мы сначала проводим точную диагностику на профильных сканерах и только после письменного согласования цены приступаем к работам.',
    equipHeading: 'Оборудование в нашей мастерской',
    equips: [
      { title: 'BMW ISTA и Mercedes XENTRY:', text: 'Компьютерная диагностика, чтение параметров, кодирование и адаптация АКПП.' },
      { title: 'VAG ODIS и Porsche PIWIS:', text: 'Диагностика и калибровка DSG, S-Tronic и PDK для Audi, VW, SEAT, Škoda и Porsche.' },
      { title: 'DIAGBOX, GDS2, CLIP, VIDA, SDD/PATHFINDER:', text: 'Профильная диагностика Peugeot, Citroën, Opel, Renault, Volvo и Land Rover.' },
      { title: 'Сервис АКПП по допускам OEM:', text: 'Подбор масла и фильтров по VIN, контроль уровня по температуре и сброс адаптаций.' },
    ],
    policyHeading: 'Прозрачность и письменная смета',
    policyText: 'Используем детали и жидкости стандарта OEM или проверенных брендов, согласовывая выбор заранее. Работы начинаются только после вашего подтверждения сметы; условия гарантии фиксируются письменно.',
    areaHeading: 'Зона обслуживания (эвакуатор 24/7)',
    areaText: 'Собственный парк из 3 эвакуаторов обслуживает Фетхие, Гёджек, Олюдениз, Сейдикемер, Ортаджу, Даламан, Каш и Калкан.',
    contactBtn: 'Написать в WhatsApp',
    pricingBtn: 'Политика цен',
    faqHeading: 'Частые вопросы',
    faqs: [
      {
        question: 'С какого года работает сервис Bursalı Oto?',
        answer: 'Семейная мастерская работает в Фетхие с 1986 года. Принимаем клиентов на турецком, английском, русском, украинском и арабском языках.',
      },
      {
        question: 'Называете ли вы цену до начала ремонта?',
        answer: 'Да, сначала проводим диагностику и отправляем письменную смету. Без вашего согласия работы не начинаются.',
      },
      {
        question: 'Куда выезжает ваш эвакуатор 24/7?',
        answer: 'Наши 3 эвакуатора выезжают в Фетхие, Гёджек, Олюдениз, Сейдикемер, Ортаджу, Даламан, Каш и Калкан.',
      },
    ],
  },
  uk: {
    title: 'Про нас | Bursalı Oto Servis Фетхіє',
    description: 'Сімейний незалежний автосервіс у Фетхіє з 1986 року: марочне обладнання, сервіс АКПП, письмовий кошторис до старту та евакуатор 24/7.',
    homeLabel: 'Головна',
    crumbLabel: 'Про нас',
    h1: 'Про сервіс Bursalı Oto Servis Фетхіє',
    lead: 'Bursalı Oto Servis — незалежний сімейний автосервіс у Фетхіє (Yeni Sanayi Sitesi, 264. Sk. No: 1/2), що працює з 1986 року та використовує марочні діагностичні системи.',
    storyHeading: 'Наша історія та підхід',
    storyText: 'Заснований у 1986 році сімейний бізнес продовжує друге покоління майстрів. Спочатку ми знаходимо точну причину несправності на сканері, погоджуємо деталі та вартість письмово і лише потім починаємо ремонт.',
    equipHeading: 'Обладнання в нашій майстерні',
    equips: [
      { title: 'BMW ISTA та Mercedes XENTRY:', text: 'Діагностика, кодування та адаптація трансмісій.' },
      { title: 'VAG ODIS та Porsche PIWIS:', text: 'Профільна діагностика та калібрування DSG, S-Tronic і PDK.' },
      { title: 'DIAGBOX, GDS2, CLIP, VIDA, SDD/PATHFINDER:', text: 'Системна діагностика для Peugeot, Citroën, Opel, Renault, Volvo та Land Rover.' },
      { title: 'Сервіс АКПП за допусками OEM:', text: 'Підбір оливи й фільтрів за VIN та температурна перевірка рівня.' },
    ],
    policyHeading: 'Прозорість і письмовий кошторис',
    policyText: 'Використовуємо деталі якості OEM або перевірених виробників; ви заздалегідь отримуєте письмовий кошторис та умови гарантії відповідно до типу робіт.',
    areaHeading: 'Географія обслуговування (евакуатор 24/7)',
    areaText: 'Наші 3 евакуатори працюють у Фетхіє, Геджеку, Олюденізі, Сейдікемері, Ортаджі, Даламані, Каші та Калкані.',
    contactBtn: 'Написати в WhatsApp',
    pricingBtn: 'Цінова політика',
    faqHeading: 'Часті запитання',
    faqs: [
      {
        question: 'З якого року працює Bursalı Oto?',
        answer: 'Сервіс працює у Фетхіє з 1986 року; спілкуємося турецькою, англійською, російською, українською та арабською.',
      },
      {
        question: 'Чи погоджується вартість до початку робіт?',
        answer: 'Так, жодні роботи не розпочинаються без вашого схвалення письмового кошторису.',
      },
      {
        question: 'Які райони покриває евакуатор 24/7?',
        answer: 'Наші 3 машини обслуговують Фетхіє, Геджек, Олюденіз, Сейдікемер, Ортаджу, Даламан, Каш і Калкан.',
      },
    ],
  },
  ar: {
    title: 'من نحن | بورصالي أوتو سيرفس فتحية',
    description: 'مركز صيانة عائلي مستقل في فتحية منذ 1986: أجهزة فحص مخصصة، صيانة نواقل الحركة، عرض سعر مكتوب قبل العمل وسطحة 24/7.',
    homeLabel: 'الرئيسية',
    crumbLabel: 'من نحن',
    h1: 'نبذة عن بورصالي أوتو سيرفس فتحية',
    lead: 'بورصالي أوتو سيرفس هو مركز صيانة عائلي مستقل في المنطقة الصناعية بفتحية (264. Sokak No: 1/2) يواصل حرفة الصيانة من جيل إلى جيل منذ عام 1986 بأجهزة الفحص المخصصة.',
    storyHeading: 'قصتنا ومنهج عملنا',
    storyText: 'منذ تأسيس الورشة عام 1986، يواصل الجيل الثاني تقديم خدمة منظمة وشفافة. نعتمد على الفحص الدقيق بأجهزة العلامات التجارية أولاً ثم نقدم عرض سعر مكتوباً لموافقتك قبل بدء أي عمل.',
    equipHeading: 'الأجهزة المتوفرة في ورشتنا',
    equips: [
      { title: 'BMW ISTA و Mercedes XENTRY:', text: 'فحص الأعطال والبرمجة ومعايرة نواقل الحركة.' },
      { title: 'VAG ODIS و Porsche PIWIS:', text: 'فحص دقيق ومعايرة نواقل DSG و S-Tronic و PDK.' },
      { title: 'DIAGBOX, GDS2, CLIP, VIDA, SDD/PATHFINDER:', text: 'تغطية فنية لسيارات بيجو وسيتروين وأوبل ورينو وفولفو ولاند روفر.' },
      { title: 'صيانة القير بمواصفات OEM:', text: 'تحديد الزيت والفلتر عبر رقم الشاصي مع ضبط المستوى بالحرارة والمعايرة.' },
    ],
    policyHeading: 'الشفافية والعرض المكتوب',
    policyText: 'نستخدم قطع غيار وزيوت وفق مواصفات OEM أو بدائل موثوقة، ونرسل التكلفة مكتوبة للموافقة المسبقة قبل التنفيذ مع بيان شروط الضمان خطياً حسب نوع العمل.',
    areaHeading: 'نطاق الخدمة (مع سطحة 24/7)',
    areaText: 'نخدم فتحية وغوجيك وأولودينيز وسيديكيمير وأورتاجا ودالامان وكاش وكالكان عبر أسطولنا المكوّن من 3 سطحات.',
    contactBtn: 'تواصل عبر واتساب',
    pricingBtn: 'سياسة التسعير',
    faqHeading: 'الأسئلة الشائعة',
    faqs: [
      {
        question: 'منذ متى يعمل مركز بورصالي أوتو؟',
        answer: 'نعمل في فتحية منذ عام 1986، ونقدم الخدمة باللغات التركية والإنجليزية والروسية والأوكرانية والعربية.',
      },
      {
        question: 'هل يتم إعلام العميل بالتكلفة قبل بدء العمل؟',
        answer: 'نعم، نفحص السيارة أولاً ونرسل عرض سعر مكتوباً ولا يبدأ أي إصلاح قبل موافقتك.',
      },
      {
        question: 'ما المناطق التي تغطيها السطحة 24/7؟',
        answer: 'تغطي سطحاتنا الثلاث فتحية وغوجيك وأولودينيز وسيديكيمير وأورتاجا ودالامان وكاش وكالكان.',
      },
    ],
  },
};

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const c = COPY[locale] || COPY.tr;

  return buildSEOContract({
    locale,
    path: '/hakkimizda',
    title: c.title,
    description: c.description,
  });
}

export default async function AboutPage({ params }) {
  const { locale } = await params;
  const c = COPY[locale] || COPY.tr;
  const faqList = locale === 'tr' ? businessData.faq : (c.faqs || businessData.faq);

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      mainEntity: {
        '@type': 'AutoRepair',
        name: businessData.name,
        description: c.description,
        foundingDate: '1986',
        url: businessData.url,
        image: `${SITE_URL}/bg.webp`,
        telephone: '+90-554-881-20-21',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Taşyaka Mahallesi, Yeni Sanayi Sitesi, 264. Sokak, No: 1/2',
          addressLocality: 'Fethiye',
          addressRegion: 'Muğla',
          postalCode: '48300',
          addressCountry: 'TR',
        },
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqList.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: c.homeLabel,
          item: `${SITE_URL}/${locale}`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: c.crumbLabel,
          item: `${SITE_URL}/${locale}/hakkimizda`,
        },
      ],
    },
  ];

  return (
    <main style={{ paddingTop: '100px', minHeight: '100vh', paddingBottom: '4rem' }}>
      <div className="container">
        <nav aria-label="breadcrumb" style={{ marginBottom: '2rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
          <ol style={{ listStyle: 'none', padding: 0, display: 'flex', gap: '0.5rem' }}>
            <li><Link href={`/${locale}`} style={{ color: 'var(--gold)', textDecoration: 'none' }}>{c.homeLabel}</Link></li>
            <li>/</li>
            <li aria-current="page" style={{ color: 'var(--text-light)' }}>{c.crumbLabel}</li>
          </ol>
        </nav>

        <div className="glass-panel" style={{ padding: '3rem', marginBottom: '3rem' }}>
          <h1 style={{ color: 'var(--gold)', marginBottom: '1.5rem', fontSize: '2.5rem' }}>{c.h1}</h1>

          <div className="answer-first-block" style={{ backgroundColor: 'rgba(255, 215, 0, 0.05)', padding: '1.5rem', borderRadius: '8px', borderLeft: '4px solid var(--gold)', marginBottom: '2rem' }}>
            <p style={{ fontSize: '1.2rem', lineHeight: '1.6', margin: 0 }}>{c.lead}</p>
          </div>

          <h2 style={{ marginBottom: '1rem', color: 'var(--text-light)' }}>{c.storyHeading}</h2>
          <p style={{ fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '1.5rem' }}>{c.storyText}</p>

          <h2 style={{ marginBottom: '1rem', color: 'var(--text-light)' }}>{c.equipHeading}</h2>
          <ul style={{ listStyleType: 'disc', marginInlineStart: '2rem', fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '2rem' }}>
            {c.equips.map((eq, i) => (
              <li key={i}>
                <strong>{eq.title}</strong> {eq.text}
              </li>
            ))}
          </ul>

          <h2 style={{ marginBottom: '1rem', color: 'var(--text-light)' }}>{c.policyHeading}</h2>
          <p style={{ fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '2rem' }}>{c.policyText}</p>

          <h2 style={{ marginBottom: '1rem', color: 'var(--text-light)' }}>{c.areaHeading}</h2>
          <p style={{ fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '2rem' }}>{c.areaText}</p>

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '2rem' }}>
            <a href="https://wa.me/905548812021" target="_blank" rel="noopener noreferrer" className="btn btn-primary">{c.contactBtn}</a>
            <Link href={`/${locale}/seffaf-fiyatlandirma`} className="btn btn-gold" style={{ background: 'transparent', border: '1px solid var(--glass-border)' }}>{c.pricingBtn}</Link>
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '3rem', marginBottom: '3rem' }}>
          <h2 style={{ color: 'var(--gold)', marginBottom: '2rem', fontSize: '2rem' }}>{c.faqHeading}</h2>
          {faqList.map((item, i) => (
            <div key={i} style={{ marginBottom: '1.5rem', paddingBottom: '1.5rem', borderBottom: i < faqList.length - 1 ? '1px solid var(--glass-border)' : 'none' }}>
              <h3 style={{ color: 'var(--text-light)', fontSize: '1.15rem', marginBottom: '0.75rem' }}>{item.question}</h3>
              <p style={{ fontSize: '1.05rem', lineHeight: '1.7', margin: 0, color: 'var(--text-muted)' }}>{item.answer}</p>
            </div>
          ))}
        </div>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </main>
  );
}
