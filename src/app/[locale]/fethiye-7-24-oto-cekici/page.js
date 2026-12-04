import { buildSEOContract, SITE_URL } from '@/lib/seo/canonical';
import PremiumWorkshopMatrix from '@/components/PremiumWorkshopMatrix';

const COPY = {
  tr: {
    title: '7/24 Fethiye Oto Çekici ve Yol Yardım | Bursalı Oto Servis',
    description: 'Fethiye, Göcek, Ölüdeniz, Seydikemer, Ortaca, Dalaman, Kaş ve Kalkan hattında 3 adet çekici ile 7/24 oto kurtarma. WhatsApp ile konum gönderin: +90 554 881 20 21.',
    badge: '🛡️ 7/24 Kesintisiz Acil Çekici (3 Araçlık Filo)',
    h1: 'Fethiye 7/24 Oto Çekici ve Yol Yardım',
    leadStrong: 'Fethiye ve çevresinde 7/24 oto çekici ve yol yardım hizmeti veriyoruz.',
    leadRest: ' WhatsApp üzerinden konumunuzu paylaştıktan sonra en yakın uygun çekicimizi yönlendiriyoruz. Bünyemizdeki 3 adet donanımlı çekici ile Fethiye, Göcek, Ölüdeniz, Seydikemer, Ortaca, Dalaman, Kaş ve Kalkan bölgesine hizmet veriyoruz: +90 554 881 20 21.',
    intro: 'Arıza, kaza veya şanzıman kilitlenmesi durumunda aracınızı güvenle taşımak için kendi oto kurtarıcı filomuzla yanınızdayız. Alçak şasili veya Air süspansiyonlu araçlar için uygun yükleme planlaması yapılır.',
    casesHeading: 'Hangi Durumlarda Bizi Arayabilirsiniz?',
    cases: [
      'Trafik kazası veya arıza sonrası güvenli araç nakli',
      'Otomatik şanzıman kilitlenmesi, motor arızası veya yürümeyen araçlar',
      'Akü bitmesi ve yerinde akü takviyesi',
      'Alçak şasili ve Air süspansiyonlu araçların özenle taşınması',
    ],
    faqHeading: 'Sıkça Sorulan Sorular (SSS)',
    faqs: [
      {
        q: 'Çekici ne kadar sürede gelir?',
        a: 'Konumunuzu aldıktan sonra en yakın uygun çekicimizi yönlendiriyoruz. Bünyemizde 3 adet çekici bulunduğu için planlama hızlı yapılır; varış süresi bulunduğunuz mesafeye ve yol durumuna göre değişir.',
      },
      {
        q: 'Aracımı doğrudan servisinize mi getiriyorsunuz?',
        a: 'İsterseniz aracınızı Fethiye Yeni Sanayi Sitesi, 264. Sokak No: 1/2 adresindeki kendi servisimize ve 7/24 kameralı alanımıza getiriyor, marka cihazlarıyla ön teşhis yapıyoruz; isterseniz belirttiğiniz adrese naklediyoruz.',
      },
      {
        q: 'Alçak veya Air süspansiyonlu araçları çekebiliyor musunuz?',
        a: 'Evet. Aradığınızda aracın modelini, yüksekliğini ve şanzıman/süspansiyon durumunu paylaşmanız yeterlidir; yüklemeyi buna göre planlıyoruz.',
      },
    ],
    waBtn: '📍 WhatsApp İle Konum Gönder (7/24)',
    waText: 'Yolda kaldım, acil çekici lazım. Konumum:',
    callBtn: '📞 Hemen Ara: +90 554 881 20 21',
    homeLabel: 'Ana Sayfa',
    crumbLabel: '7/24 Acil Oto Çekici',
    serviceName: 'Fethiye 7/24 Oto Çekici',
  },
  en: {
    title: '24/7 Fethiye Tow Truck & Roadside Assistance | Bursali Oto',
    description: '24/7 emergency tow truck with 3 recovery vehicles covering Fethiye, Göcek, Ölüdeniz, Dalaman, Ortaca, Seydikemer, Kaş & Kalkan. Send WhatsApp pin.',
    badge: '🛡️ 24/7 Emergency Recovery (3 Tow Trucks in Fleet)',
    h1: 'Fethiye 24/7 Tow Truck & Roadside Assistance',
    leadStrong: 'We operate 24/7 tow truck and roadside recovery across Fethiye and the surrounding coast.',
    leadRest: ' Share your location pin via WhatsApp and we dispatch our nearest available truck. With 3 equipped recovery trucks in our fleet, we cover Fethiye, Göcek, Ölüdeniz, Seydikemer, Ortaca, Dalaman, Kaş, and Kalkan: +90 554 881 20 21.',
    intro: 'Whether your car has broken down, locked in gear, or needs recovery after an incident, our own fleet handles safe transport—including low-clearance and air-suspension vehicles.',
    casesHeading: 'When Can You Call Us?',
    cases: [
      'Safe vehicle transport after breakdown or roadside incident',
      'Automatic gearbox lockups, engine faults, or non-starting cars',
      'Flat battery jump-starts and roadside assistance',
      'Careful loading for low-clearance and air-suspension vehicles',
    ],
    faqHeading: 'Frequently Asked Questions',
    faqs: [
      {
        q: 'How fast can a tow truck reach me?',
        a: 'Once we receive your live WhatsApp pin, we dispatch the nearest available truck from our 3-truck fleet; arrival time depends on distance and road conditions around Fethiye.',
      },
      {
        q: 'Can you bring my car straight to your workshop?',
        a: 'Yes. We can recover your vehicle directly to our workshop at Fethiye Yeni Sanayi Sitesi, 264. Sokak No: 1/2 (with 24/7 camera monitoring) for brand diagnostics, or transport it to an address you choose.',
      },
      {
        q: 'Can you recover low-clearance or air-suspension vehicles safely?',
        a: 'Yes. When you call or message, let us know the model, ride height, and whether the gearbox is stuck in Park so we plan the loading gear accordingly.',
      },
    ],
    waBtn: '📍 Send Location on WhatsApp (24/7)',
    waText: 'Hello, I need an emergency 24/7 tow truck. Here is my vehicle & location:',
    callBtn: '📞 Call Now: +90 554 881 20 21',
    homeLabel: 'Home',
    crumbLabel: '24/7 Tow Truck',
    serviceName: 'Fethiye 24/7 Tow Truck & Recovery',
  },
  ru: {
    title: 'Эвакуатор 24/7 Фетхие и помощь на дороге | Bursalı Oto',
    description: 'Круглосуточный эвакуатор в Фетхие, Гёджеке, Олюденизе, Даламане, Каше и Калкане (собственный парк из 3 машин). Отправьте геолокацию в WhatsApp.',
    badge: '🛡️ Эвакуатор 24/7 (3 собственные машины)',
    h1: 'Эвакуатор 24/7 и помощь на дороге в Фетхие',
    leadStrong: 'Мы оказываем круглосуточные услуги эвакуатора и техпомощи на дороге в Фетхие и по всему побережью.',
    leadRest: ' Отправьте геопозицию в WhatsApp — выезжаем сразу после подтверждения. Собственный парк из 3 эвакуаторов обслуживает Фетхие, Гёджек, Олюдениз, Сейдикемер, Ортаджу, Даламан, Каш и Калкан: +90 554 881 20 21.',
    intro: 'Мы бережно перевозим автомобили при поломке двигателя, блокировке АКПП или после ДТП, включая низкие автомобили и машины с пневмоподвеской.',
    casesHeading: 'Когда к нам обращаются',
    cases: [
      'Безопасная эвакуация при поломке или после ДТП',
      'Блокировка АКПП, отказ двигателя или электроники',
      'Разрядка аккумулятора и запуск на месте',
      'Аккуратная погрузка автомобилей с низким клиренсом и пневмоподвеской',
    ],
    faqHeading: 'Частые вопросы (FAQ)',
    faqs: [
      {
        q: 'Как быстро приезжает эвакуатор?',
        a: 'Мы выезжаем сразу после получения геолокации в WhatsApp. Наличие 3 собственных эвакуаторов сокращает ожидание, а точное время зависит от расстояния до вашей точки.',
      },
      {
        q: 'Вы доставляете автомобиль прямо в ваш автосервис?',
        a: 'Да, можем привезти машину на нашу охраняемую территорию с видеонаблюдением (Yeni Sanayi Sitesi, 264. Sk. No: 1/2) для диагностики либо по указанному вами адресу.',
      },
      {
        q: 'Можно ли перевезти низкий авто или машину с пневмоподвеской?',
        a: 'Да. Сообщите по телефону модель автомобиля, высоту и состояние коробки передач, чтобы мы подобрали способ погрузки.',
      },
    ],
    waBtn: '📍 Отправить геолокацию в WhatsApp (24/7)',
    waText: 'Здравствуйте! Нужен срочный эвакуатор 24/7. Моя геолокация и авто:',
    callBtn: '📞 Позвонить: +90 554 881 20 21',
    homeLabel: 'Главная',
    crumbLabel: 'Эвакуатор 24/7',
    serviceName: 'Эвакуатор 24/7 в Фетхие',
  },
  uk: {
    title: 'Евакуатор 24/7 Фетхіє та допомога на дорозі | Bursalı Oto',
    description: 'Цілодобовий евакуатор у Фетхіє, Геджеку, Олюденізі, Даламані, Каші та Калкані (власні 3 машини). Надішліть геолокацію у WhatsApp.',
    badge: '🛡️ Евакуатор 24/7 (3 власні машини)',
    h1: 'Евакуатор 24/7 та допомога на дорозі у Фетхіє',
    leadStrong: 'Ми надаємо цілодобові послуги евакуатора та допомоги на дорозі у Фетхіє та прилеглих районах.',
    leadRest: ' Надішліть геолокацію у WhatsApp — виїжджаємо одразу після отримання. Власні 3 евакуатори обслуговують Фетхіє, Геджек, Олюденіз, Сейдікемер, Ортаджу, Даламан, Каш і Калкан: +90 554 881 20 21.',
    intro: 'Забезпечуємо безпечне транспортування при поломці двигуна, блокуванні АКПП чи після ДТП, включно з авто з низьким кліренсом та пневмопідвіскою.',
    casesHeading: 'У яких випадках варто звертатися',
    cases: [
      'Безпечне перевезення після поломки або ДТП',
      'Блокування АКПП, відмова двигуна чи електроніки',
      'Розряджений акумулятор і допомога на місці',
      'Дбайливе завантаження низьких авто та авто з пневмопідвіскою',
    ],
    faqHeading: 'Часті запитання (FAQ)',
    faqs: [
      {
        q: 'Як швидко приїжджає евакуатор?',
        a: 'Виїжджаємо одразу після отримання вашої точки у WhatsApp. Завдяки 3 власним евакуаторам не доводиться довго чекати в черзі.',
      },
      {
        q: 'Чи везете авто безпосередньо на ваш сервіс?',
        a: 'Так, можемо доставити авто на наш сервіс під відеоспостереженням (Yeni Sanayi Sitesi, 264. Sk. No: 1/2) або на будь-яку вказану адресу.',
      },
      {
        q: 'Чи перевозите авто з пневмопідвіскою або низьким кліренсом?',
        a: 'Так, просто вкажіть під час дзвінка модель і стан авто для правильного завантаження.',
      },
    ],
    waBtn: '📍 Надіслати геолокацію у WhatsApp (24/7)',
    waText: 'Добрий день! Потрібен терміновий евакуатор 24/7. Моя геолокація та авто:',
    callBtn: '📞 Зателефонувати: +90 554 881 20 21',
    homeLabel: 'Головна',
    crumbLabel: 'Евакуатор 24/7',
    serviceName: 'Евакуатор 24/7 у Фетхіє',
  },
  ar: {
    title: 'سطحة 24/7 في فتحية والمساعدة على الطريق | بورصالي أوتو',
    description: 'خدمة سحب السيارات 24/7 في فتحية وغوجيك وأولودينيز ودالامان وكاش وكالكان بأسطول من 3 سطحات. أرسل موقعك عبر واتساب.',
    badge: '🛡️ سحب طوارئ 24/7 (3 سطحات مجهزة)',
    h1: 'سطحة 24/7 والمساعدة على الطريق في فتحية',
    leadStrong: 'نقدم خدمة سحب السيارات والمساعدة على الطريق على مدار الساعة 24/7 في فتحية والمناطق المجاورة.',
    leadRest: ' أرسل موقعك عبر واتساب لننطلق فوراً. بفضل وجود 3 سطحات في أسطولنا نغطي فتحية، غوجيك، أولودينيز، سيديكيمير، أورتاجا، دالامان، كاش وكالكان: +90 554 881 20 21.',
    intro: 'نتولى النقل الآمن للسيارات المتعطلة أو عند تعطل ناقل الحركة أو الحوادث، بما يشمل السيارات المنخفضة والمزودة بنظام التعليق الهوائي.',
    casesHeading: 'متى يمكنك الاتصال بنا؟',
    cases: [
      'النقل الآمن بعد الأعطال المفاجئة أو الحوادث',
      'انغلاق ناقل الحركة الأوتوماتيكي أو أعطال المحرك والكهرباء',
      'شحن البطارية والمساعدة الميدانية على الطريق',
      'تحميل آمن للسيارات المنخفضة أو ذات التعليق الهوائي',
    ],
    faqHeading: 'الأسئلة الشائعة',
    faqs: [
      {
        q: 'كم يستغرق وصول السطحة؟',
        a: 'ننطلق فور استلام موقعك عبر واتساب. وبفضل امتلاكنا 3 سطحات مجهزة يكون الانتظار في حده الأدنى وتعتمد المدة على المسافة.',
      },
      {
        q: 'هل تنقلون السيارة مباشرة إلى مركزكم؟',
        a: 'نعم، يمكننا نقل سيارتك إلى ورشتنا في المنطقة الصناعية بفتحية (264. Sokak No: 1/2) المزودة بكاميرات مراقبة 24/7 أو إلى العنوان الذي تختاره.',
      },
      {
        q: 'هل يمكنكم سحب السيارات المنخفضة أو ذات التعليق الهوائي؟',
        a: 'نعم، يكفي إبلاغنا بنوع السيارة وارتفاعها وحالة القير عند الاتصال لنخطط التحميل بشكل مناسب.',
      },
    ],
    waBtn: '📍 أرسل الموقع عبر واتساب (24/7)',
    waText: 'مرحباً، أحتاج إلى سطحة طوارئ 24/7. موقعي ونوع السيارة:',
    callBtn: '📞 اتصل الآن: +90 554 881 20 21',
    homeLabel: 'الرئيسية',
    crumbLabel: 'سطحة 24/7',
    serviceName: 'سطحة 24/7 في فتحية',
  },
};

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const c = COPY[locale] || COPY.tr;

  return buildSEOContract({
    locale,
    path: '/fethiye-7-24-oto-cekici',
    title: c.title,
    description: c.description,
  });
}

export default async function TowingPage({ params }) {
  const { locale } = await params;
  const c = COPY[locale] || COPY.tr;
  const waHref = `https://wa.me/905548812021?text=${encodeURIComponent(c.waText)}`;

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: c.serviceName,
      provider: {
        '@type': 'AutoRepair',
        name: 'Bursalı Oto Servis Fethiye',
        telephone: '+905548812021',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Taşyaka Mahallesi, Yeni Sanayi Sitesi, 264. Sokak, No: 1/2',
          addressLocality: 'Fethiye',
          addressRegion: 'Muğla',
          postalCode: '48300',
          addressCountry: 'TR',
        },
      },
      areaServed: [
        { '@type': 'City', name: 'Fethiye' },
        { '@type': 'City', name: 'Göcek' },
        { '@type': 'City', name: 'Ölüdeniz' },
        { '@type': 'City', name: 'Seydikemer' },
        { '@type': 'City', name: 'Ortaca' },
        { '@type': 'City', name: 'Dalaman' },
        { '@type': 'City', name: 'Kaş' },
        { '@type': 'City', name: 'Kalkan' },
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
          item: `${SITE_URL}/${locale}/fethiye-7-24-oto-cekici`,
        },
      ],
    },
  ];

  return (
    <main style={{ paddingTop: '100px', minHeight: '100vh' }}>
      <div className="container">
        <div className="glass-panel" style={{ padding: '3rem', marginBottom: '3rem', borderLeft: '4px solid #e11d48' }}>
          <div style={{ display: 'inline-block', background: 'rgba(225, 29, 72, 0.1)', color: '#e11d48', padding: '0.5rem 1rem', borderRadius: '100px', fontWeight: 'bold', marginBottom: '1rem' }}>
            {c.badge}
          </div>
          <h1 style={{ color: 'var(--text-light)', marginBottom: '1.5rem', fontSize: '2.5rem' }}>{c.h1}</h1>

          <div className="answer-first-block" style={{ backgroundColor: 'rgba(225, 29, 72, 0.05)', padding: '1.5rem', borderRadius: '8px', borderLeft: '4px solid #e11d48', marginBottom: '2rem' }}>
            <p style={{ fontSize: '1.2rem', lineHeight: '1.6', margin: 0 }}>
              <strong>{c.leadStrong}</strong>
              {c.leadRest}
            </p>
          </div>

          <p style={{ fontSize: '1.2rem', lineHeight: '1.8', marginBottom: '2rem' }}>
            {c.intro}
          </p>

          <h2 style={{ marginBottom: '1rem', color: 'var(--text-light)' }}>{c.casesHeading}</h2>
          <ul style={{ listStyleType: 'disc', marginInlineStart: '2rem', fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '2rem' }}>
            {c.cases.map((item, i) => (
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

          <PremiumWorkshopMatrix locale={locale} showTable={false} />

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '2rem' }}>
            <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ background: '#e11d48', color: 'white', border: 'none' }}>
              {c.waBtn}
            </a>
            <a href="tel:+905548812021" className="btn btn-gold">
              {c.callBtn}
            </a>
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
