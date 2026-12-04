import Image from 'next/image';
import Link from 'next/link';
import TrustBadges from '@/components/TrustBadges';
import { getTranslations } from 'next-intl/server';
import { container } from '@/application/di/container';
import { buildSEOContract } from '@/lib/seo/canonical';
import { businessData } from '@/lib/business';
import { setRequestLocale } from 'next-intl/server';
import Reveal from '@/components/anim/Reveal';
import dynamic from 'next/dynamic';
import { arizaUrl } from '@/lib/urls';
import { UI_TEXT } from '@/lib/uiText';

const MapFacade = dynamic(() => import('@/components/MapFacade'), { 
  loading: () => <div style={{ height: '320px', background: '#2a2a2a', borderRadius: '16px' }}>...</div>
});
const Gallery = dynamic(() => import('@/components/Gallery'), {
  loading: () => <div style={{ height: '200px' }} />
});

const HOME_EXTRA = {
  tr: {
    brandLine: 'Alman ve Avrupa marka araçlarda (BMW, Mercedes-Benz, Audi, Porsche, Volkswagen, Land Rover, Volvo, SEAT, Škoda, Opel, Peugeot, Citroën, Renault) marka teşhis cihazlarıyla periyodik bakım, şanzıman ve mekanik servis hizmeti sunuyoruz.',
    addressLabel: 'Adres:',
    hoursLabel: 'Çalışma Saatleri:',
    btnPorsche: 'Porsche & Mercedes Özel Servis',
    btnEnglish: 'English Speaking Mechanic',
    btnTow: '7/24 Acil Oto Çekici',
    btnPricing: 'Şeffaf Fiyatlandırma',
    btnGearbox: 'Otomatik Şanzıman Tamiri',
    faqs: [
      {
        q: "Fethiye'de arıza yapan aracım için nasıl çekici çağırabilirim?",
        a: "Sadece iletişim numaramızdan veya WhatsApp üzerinden konum atmanız yeterlidir. Bünyemizdeki 3 adet çekici ile 7/24 aktif oto kurtarma desteği sağlıyor, aracınızı güvenle servisimize veya belirlediğiniz adrese ulaştırıyoruz.",
      },
      {
        q: 'Parça seçimi ve fiyatlandırma nasıl ilerliyor?',
        a: 'Motor, mekanik ve otomatik şanzıman işlemlerinde OEM spesifikasyonuna uygun veya güvenilirliği kanıtlanmış parça ve yağ seçeneklerini işlem öncesinde yazılı teklif olarak sunar, yalnızca onayınızla işe başlarız.',
      },
      {
        q: 'Arıza tespiti için hangi cihazları kullanıyorsunuz?',
        a: 'Deneme-yanılma yöntemi yerine atölyemizdeki BMW ISTA, Mercedes XENTRY, VAG ODIS, Porsche PIWIS, DIAGBOX, GDS2, CLIP, VIDA ve SDD/PATHFINDER marka cihazlarıyla önce arızayı noktasal tespit ediyoruz.',
      },
    ],
  },
  en: {
    brandLine: 'We provide brand-diagnostic maintenance, automatic gearbox care, and mechanical repairs for BMW, Mercedes-Benz, Audi, Porsche, Volkswagen, Land Rover, Volvo, SEAT, Škoda, Opel, Peugeot, Citroën, and Renault.',
    addressLabel: 'Address:',
    hoursLabel: 'Working Hours:',
    btnPorsche: 'Porsche & Mercedes Specialist',
    btnEnglish: 'English Speaking Mechanic',
    btnTow: '24/7 Emergency Tow Truck',
    btnPricing: 'Transparent Pricing',
    btnGearbox: 'Automatic Transmission Repair',
    faqs: [
      {
        q: 'How can I call a tow truck if my car breaks down around Fethiye?',
        a: 'Just call +90 554 881 20 21 or share your location pin on WhatsApp. With our own fleet of 3 recovery trucks operating 24/7, we recover your car safely across Fethiye, Göcek, Ölüdeniz, Dalaman, Kaş, and Kalkan.',
      },
      {
        q: 'How do parts selection and pricing work?',
        a: 'Before any engine, mechanical, or gearbox work starts, we diagnose the fault first and share an upfront written quote outlining OEM-spec fluid and part options. Nothing starts without your approval.',
      },
      {
        q: 'Which diagnostic systems do you use in your workshop?',
        a: 'We avoid guesswork and inspect vehicles using dedicated brand systems in our workshop: BMW ISTA, Mercedes XENTRY, VAG ODIS, Porsche PIWIS, DIAGBOX, GDS2, CLIP, VIDA, and SDD/PATHFINDER.',
      },
    ],
  },
  ru: {
    brandLine: 'Мы выполняем диагностику, ТО, ремонт АКПП и механических узлов для BMW, Mercedes-Benz, Audi, Porsche, Volkswagen, Land Rover, Volvo, SEAT, Škoda, Opel, Peugeot, Citroën и Renault.',
    addressLabel: 'Адрес:',
    hoursLabel: 'Часы работы:',
    btnPorsche: 'Сервис Porsche и Mercedes',
    btnEnglish: 'English Speaking Mechanic',
    btnTow: 'Эвакуатор 24/7',
    btnPricing: 'Прозрачные цены',
    btnGearbox: 'Ремонт АКПП',
    faqs: [
      {
        q: 'Как вызвать эвакуатор при поломке в районе Фетхие?',
        a: 'Достаточно позвонить по номеру +90 554 881 20 21 или отправить геолокацию в WhatsApp. У нас собственный парк из 3 эвакуаторов 24/7 по маршрутам Фетхие, Гёчек, Олюдениз, Даламан, Каш и Калкан.',
      },
      {
        q: 'Как подбираются запчасти и согласовывается цена?',
        a: 'Сначала проводим марочную диагностику, затем даём письменную смету с вариантами масел и запчастей по допускам OEM и приступаем к работе только после вашего подтверждения.',
      },
      {
        q: 'Какое диагностическое оборудование используется в сервисе?',
        a: 'Вместо метода проб и ошибок мы работаем с марочными системами BMW ISTA, Mercedes XENTRY, VAG ODIS, Porsche PIWIS, DIAGBOX, GDS2, CLIP, VIDA и SDD/PATHFINDER.',
      },
    ],
  },
  uk: {
    brandLine: 'Виконуємо діагностику, планове ТО, ремонт АКПП та механічних вузлів для BMW, Mercedes-Benz, Audi, Porsche, Volkswagen, Land Rover, Volvo, SEAT, Škoda, Opel, Peugeot, Citroën і Renault.',
    addressLabel: 'Адреса:',
    hoursLabel: 'Години роботи:',
    btnPorsche: 'Сервіс Porsche та Mercedes',
    btnEnglish: 'English Speaking Mechanic',
    btnTow: 'Евакуатор 24/7',
    btnPricing: 'Прозорі ціни',
    btnGearbox: 'Ремонт АКПП',
    faqs: [
      {
        q: 'Як викликати евакуатор у районі Фетхіє?',
        a: 'Зателефонуйте на +90 554 881 20 21 або надішліть геолокацію в WhatsApp. Наш власний парк із 3 евакуаторів працює 24/7 у Фетхіє, Гечеку, Олюденізі, Даламані, Каші та Калкані.',
      },
      {
        q: 'Як відбувається підбір запчастин і погодження ціни?',
        a: 'Після діагностики ми надаємо письмовий кошторис із варіантами деталей та олив за допусками OEM і розпочинаємо ремонт лише після вашого погодження.',
      },
      {
        q: 'Яке діагностичне обладнання використовується у майстерні?',
        a: 'Замість вгадування ми використовуємо маркові системи BMW ISTA, Mercedes XENTRY, VAG ODIS, Porsche PIWIS, DIAGBOX, GDS2, CLIP, VIDA та SDD/PATHFINDER.',
      },
    ],
  },
  ar: {
    brandLine: 'نقدم خدمات الفحص المخصص، الصيانة الدورية، وإصلاح نواقل الحركة والمحركات لسيارات BMW ومرسيدس وآودي وبورشه وفولكس فاغن ولاند روفر وفولفو وسيات وسكودا وأوبل وبيجو وسيتروين ورينو.',
    addressLabel: 'العنوان:',
    hoursLabel: 'ساعات العمل:',
    btnPorsche: 'صيانة بورشه ومرسيدس',
    btnEnglish: 'English Speaking Mechanic',
    btnTow: 'سطحة طوارئ 24/7',
    btnPricing: 'تسعير شفاف',
    btnGearbox: 'صيانة القير الأوتوماتيك',
    faqs: [
      {
        q: 'كيف أطلب سطحة عند تعطل سيارتي في فتحية؟',
        a: 'يكفي الاتصال على +90 554 881 20 21 أو إرسال موقعك عبر واتساب. ينطلق فريقنا بأسطوله المكوّن من 3 سطحات على مدار الساعة في فتحية وغوجيك وأولودينيز ودالامان وكاش وكالكان.',
      },
      {
        q: 'كيف يتم اختيار القطع وتحديد التكلفة؟',
        a: 'نفحص السيارة أولاً بأجهزة الماركة ثم نقدم عرض سعر مكتوباً يوضح خيارات القطع والزيوت المطابقة لمعايير OEM، ولا نبدأ أي عمل إلا بعد موافقتك.',
      },
      {
        q: 'ما أجهزة الفحص المتوفرة في ورشتكم؟',
        a: 'نعتمد على الأجهزة المخصصة لكل علامة: BMW ISTA وMercedes XENTRY وVAG ODIS وPorsche PIWIS وDIAGBOX وGDS2 وCLIP وVIDA وSDD/PATHFINDER.',
      },
    ],
  },
};

export async function generateMetadata({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);

  const titles = {
    tr: 'Bursalı Oto Servis Fethiye | Alman Araç Servisi, 7/24 Çekici',
    en: 'Bursali Auto Repair Fethiye | German Car Service, 24/7 Tow',
    ru: 'Bursalı Oto Фетхие | Сервис BMW, Mercedes, Audi, Porsche, VW',
    uk: 'Bursalı Oto Фетхіє | Сервіс BMW, Mercedes, Audi, Porsche, VW',
    ar: 'بورصالي أوتو فتحية | صيانة BMW ومرسيدس وأودي وبورشه وفولكس فاغن',
  };

  const descriptions = {
    tr: '1986\'dan beri Fethiye\'de BMW, Mercedes, Audi, Porsche ve VW servisi. Önce teşhis, sonra yazılı teklif. 7/24 çekici: +90 554 881 20 21.',
    en: 'English-speaking car service in Fethiye since 1986: BMW, Mercedes, Audi, Porsche, VW. Diagnosis first, written quote before any work. 24/7 tow.',
    ru: 'Ремонт премиум автомобилей в Фетхие. Диагностика на оборудовании PIWIS, ODIS, ISTA, XENTRY. Эвакуатор 24/7.',
    uk: 'Ремонт преміум автомобілів у Фетхіє. Діагностика на обладнанні PIWIS, ODIS, ISTA, XENTRY. Евакуатор 24/7.',
    ar: 'خدمة صيانة وإصلاح السيارات الفاخرة في فتحية بأجهزة التشخيص الخاصة بكل علامة. سحب 24/7.',
  };

  return buildSEOContract({
    locale,
    path: '',
    title: titles[locale] || titles.tr,
    description: descriptions[locale] || descriptions.tr,
  });
}

export default async function Home({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('HomePage');
  const hx = HOME_EXTRA[locale] || HOME_EXTRA.tr;
  const ui = UI_TEXT[locale] || UI_TEXT.en;
  const recentFaults = (await container.getSortedPostsUseCase.execute(locale, 'faults')).slice(0, 4);

  return (
    <main>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-bg">
          <Image 
            src="/bg.webp" 
            alt="Bursalı Oto Servis Fethiye" 
            fill 
            priority
            fetchPriority="high"
            sizes="(max-width: 768px) 640px, (max-width: 1600px) 100vw, 1600px"
            quality={65}
            style={{ objectFit: 'cover', zIndex: -2 }}
          />
        </div>
        <div className="hero-overlay"></div>
        
        <div className="container">
          <div className="hero-content" style={{ maxWidth: '900px' }}>
            <div className="hero-badge-wrap" style={{ display: 'flex', marginBottom: '2rem' }}>
               <span className="badge" style={{ background: 'linear-gradient(90deg, rgba(212, 175, 55, 0.2) 0%, rgba(0,0,0,0) 100%)', color: 'var(--accent-gold)', fontWeight: 'bold', letterSpacing: '3px', borderLeft: '4px solid var(--accent-gold)', padding: '0.8rem 1.5rem', textTransform: 'uppercase', fontSize: '0.9rem', boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }}>
                 {t('heroBadge')}
               </span>
            </div>
            <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', lineHeight: '1.3', marginBottom: '1.5rem', fontWeight: '900', letterSpacing: '-1px', textShadow: '0 10px 30px rgba(0,0,0,0.8)' }}>
              <span style={{ color: '#fff' }}>{t('heroTitlePrefix')}</span><br />
              <span style={{ background: 'linear-gradient(to right, #d4af37, #f3e5ab, #d4af37)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', display: 'inline-block', marginTop: '0.2rem' }}>{t('title')}</span>
            </h1>
            <p style={{ fontSize: '1.3rem', marginBottom: '3rem', color: '#e2e8f0', lineHeight: '1.7', maxWidth: '750px', fontWeight: '400', textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}>
              {t('subtitle')}
            </p>
            <div className="btn-group">
              <a href="tel:+905548812021" className="btn btn-hero-gold">
                <span style={{ fontSize: '1.5rem' }} aria-hidden="true">📞</span> {t('btnEmergency')}
              </a>
              <a href={`https://wa.me/905548812021?text=${encodeURIComponent(ui.waMessage)}`} className="btn btn-hero-glass" target="_blank" rel="noopener noreferrer">
                <span style={{ fontSize: '1.5rem' }} aria-hidden="true">💬</span> {t('btnWhatsapp')}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Tow Truck & Emergency Section */}
      <section id="cekici" className="services-section section-dark">
        <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
          <div className="service-badge badge-gold">
            {t('towBadge')}
          </div>
          <h2 style={{ marginBottom: '1.5rem' }}>{t('towTitle')}</h2>
          
          <ul style={{ listStyle: 'none', maxWidth: '800px', fontSize: '1.2rem', fontWeight: '500', marginBottom: '2.5rem', textAlign: 'left', display: 'inline-block' }}>
            <li style={{ marginBottom: '0.8rem' }}><strong>{t('towBullet1Title')}</strong>{t('towBullet1Desc')}</li>
            <li style={{ marginBottom: '0.8rem' }}><strong>{t('towBullet2Title')}</strong>{t('towBullet2Desc')}</li>
            <li style={{ marginBottom: '0.8rem' }}><strong>{t('towBullet3Title')}</strong>{t('towBullet3Desc')}</li>
          </ul>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="tel:+905548812021" className="btn btn-primary" style={{ background: '#e11d48', color: 'white', fontSize: '1.2rem', padding: '1rem 2rem', border: 'none' }}>
              <span style={{ fontSize: '1rem' }}>{t('btnTowCall')}</span><br/>
              <span style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>📞 +90 554 881 20 21</span>
            </a>
            <a href={`https://wa.me/905548812021?text=${encodeURIComponent(ui.waEmergencyMessage)}`} className="btn btn-gold" style={{ fontSize: '1.2rem', padding: '1rem 2rem', display: 'flex', alignItems: 'center' }} target="_blank" rel="noopener noreferrer">
              <span aria-hidden="true">📍</span> {t('btnTowWhatsapp')}
            </a>
          </div>
        </div>
      </section>

      {/* Trust & Credibility Section */}
      <section className="services-section container" style={{ paddingTop: '5rem', paddingBottom: '2rem' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '1rem' }}>
          {t('trustTitle')}
        </h2>
        <p style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 1rem auto', color: '#94a3b8' }}>
          {t('trustDesc')}
        </p>
        
        <TrustBadges locale={locale} />
      </section>

      {/* Services Grid */}
      <section id="uzmanlik" className="services-section container">
        <h2 style={{ textAlign: 'center', marginBottom: '1rem' }}>{t('servicesTitle')}</h2>
        <p style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 1rem auto' }}>
          {t('servicesDesc')}
        </p>
        <p style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 3rem auto', color: '#94a3b8', fontSize: '0.95rem' }}>
          {hx.brandLine}
        </p>

        <div className="grid">
          {/* Card 1: Diagnostic */}
          <div className="glass-panel service-card">
            <div className="service-icon">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>
            </div>
            <h3>{t('diagTitle')}</h3>
            <p>{t('diagDesc')}</p>
          </div>

          {/* Card 2: Transmission */}
          <div className="glass-panel service-card">
            <div className="service-icon">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>
            </div>
            <h3>{t('transTitle')}</h3>
            <p>{t('transDesc')}</p>
          </div>

          {/* Card 3: 24/7 Recovery */}
          <div id="yol-yardim" className="glass-panel service-card">
            <div className="service-icon">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
            </div>
            <h3>{t('vipTitle')}</h3>
            <p>{t('vipDesc')}</p>
          </div>
        </div>
      </section>

      {/* Expat / Tourist Section (4 Languages) */}
      <section id="yabanci" className="services-section section-dark">
        <div className="container">
          <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
            <span className="badge" style={{ background: 'rgba(96, 165, 250, 0.25)', color: '#93c5fd', borderColor: 'rgba(96, 165, 250, 0.5)' }}>
              {t('expatBadge')}
            </span>
            <h2 style={{ color: 'white' }}>{t('expatTitle')}</h2>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', marginTop: '2rem', textAlign: 'left', width: '100%' }}>
              <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <h3 lang="en" style={{ color: 'var(--accent-gold)' }}>🇬🇧 English</h3>
                  <p>We explain the fault in English, give you a written quote and start only with your approval.</p>
                </div>
                <a href="https://wa.me/905548812021?text=Hello!%20My%20car%20broke%20down.%20I%20need%20a%20tow%20truck%20%2F%20urgent%20help!" className="btn btn-primary" style={{ display: 'block', width: '100%', textAlign: 'center', padding: '0.8rem', marginTop: '1rem' }} target="_blank" rel="noopener noreferrer" title="English Support">
                  🚨 Get Urgent Help
                </a>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <h3 style={{ color: 'var(--accent-gold)' }}>🇷🇺 Русский</h3>
                  <p>Объясняем неисправность по-русски, даём письменную смету и начинаем работу только с вашего согласия.</p>
                </div>
                <a href="https://wa.me/905548812021?text=Здравствуйте!%20Моя%20машина%20сломалась.%20Мне%20нужен%20эвакуатор%20%2F%20срочная%20помощь!" className="btn btn-primary" style={{ display: 'block', width: '100%', textAlign: 'center', padding: '0.8rem', marginTop: '1rem' }} target="_blank" rel="noopener noreferrer" title="Russian Support">
                  🚨 Срочная помощь
                </a>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <h3 style={{ color: 'var(--accent-gold)' }}>🇦🇪 عربي</h3>
                  <p>نشرح العطل بالعربية، ونقدم عرض سعر مكتوباً، ولا نبدأ العمل إلا بموافقتك.</p>
                </div>
                <a href="https://wa.me/905548812021?text=مرحباً،%20أحتاج%20إلى%20مساعدة%20عاجلة!" className="btn btn-primary" style={{ display: 'block', width: '100%', textAlign: 'center', padding: '0.8rem', marginTop: '1rem' }} target="_blank" rel="noopener noreferrer" title="Arabic Support">
                  🚨 مساعدة عاجلة
                </a>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <h3 style={{ color: 'var(--accent-gold)' }}>🇺🇦 Українська</h3>
                  <p>Пояснюємо несправність українською, даємо письмовий кошторис і починаємо роботу лише за вашою згодою.</p>
                </div>
                <a href="https://wa.me/905548812021?text=Добрий%20день!%20Моя%20машина%20зламалася.%20Мені%20потрібна%20допомога!" className="btn btn-primary" style={{ display: 'block', width: '100%', textAlign: 'center', padding: '0.8rem', marginTop: '1rem' }} target="_blank" rel="noopener noreferrer" title="Ukrainian Support">
                  🚨 Термінова допомога
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Google Reviews Section */}
      <Reveal className="services-section container">
        <h2 style={{ textAlign: 'center', marginBottom: '1rem' }}>{t('reviewsTitle')}</h2>
        <p style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 3rem auto' }}>
          {t('reviewsDesc')}
        </p>

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <a
            href="https://www.google.com/maps/place/BURSALI+OTO+SERV%C4%B0S/@36.6257216,29.1368531,16z/data=!3m1!4b1!4m6!3m5!1s0x14c043f908136bf7:0x197e3d1803a1d0c6!8m2!3d36.6257216!4d29.1368531!16s%2Fg%2F1hc1n_p_t"
            className="btn btn-gold"
            target="_blank"
            rel="noopener noreferrer"
            style={{ padding: '1rem 2rem', borderRadius: '8px', fontWeight: 'bold', textDecoration: 'none' }}
          >
            {locale === 'tr' ? "Google'da yorumları oku" : 'Read our reviews on Google'}
          </a>
          <a
            href="https://g.page/r/CcbQoQMYPX4ZEBM/review"
            className="btn"
            target="_blank"
            rel="noopener noreferrer"
            style={{ padding: '1rem 2rem', borderRadius: '8px', fontWeight: 'bold', textDecoration: 'none', border: '1px solid var(--accent-gold)', background: 'transparent' }}
          >
            {locale === 'tr' ? 'Yorum yazın' : 'Leave a review'}
          </a>
        </div>
      </Reveal>

      {/* SEO Internal Linking: Recent Faults */}
      {recentFaults && recentFaults.length > 0 && (
        <Reveal delay={0.5} className="services-section container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <h2 style={{ marginBottom: '0.5rem' }}>{t('faultsTitle')}</h2>
              <p style={{ color: 'var(--text-muted)', margin: 0 }}>{t('faultsDesc')}</p>
            </div>
            <Link href={`/${locale}/kutuphane`} className="btn btn-gold" aria-label={t('faultsBtn')} title={t('faultsBtn')} style={{ padding: '0.8rem 1.5rem', background: 'transparent', border: '1px solid var(--accent-gold)' }}>
              {t('faultsBtn')}
            </Link>
          </div>
          <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))' }}>
            {recentFaults.map(fault => (
              <Link key={fault.id} href={arizaUrl(locale, fault)} aria-label={`${fault.title} Detayları`} className="glass-panel hover-gold-border" style={{ display: 'block', padding: '1.5rem', textDecoration: 'none' }}>
                <span style={{ display: 'inline-block', padding: '4px 10px', background: 'rgba(212, 175, 55, 0.1)', color: 'var(--accent-gold)', borderRadius: '12px', fontSize: '0.8rem', fontWeight: 'bold', marginBottom: '1rem' }}>
                  {fault.brand}
                </span>
                <h3 style={{ color: 'var(--text-light)', fontSize: '1.1rem', marginBottom: '0.5rem', lineHeight: '1.4' }}>{fault.title}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', margin: 0 }}>{t('faultsModels')} {fault.model}</p>
              </Link>
            ))}
          </div>
        </Reveal>
      )}

      {/* Popular SEO Subpages */}
      <Reveal delay={1} className="services-section container">
        <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>{t('specialServicesTitle')}</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center', marginBottom: '3rem' }}>
          <Link href={`/${locale}/porsche-mercedes-ozel-servis`} className="btn btn-gold" style={{ background: 'transparent', border: '1px solid var(--gold)' }} title={hx.btnPorsche}>{hx.btnPorsche}</Link>
          <Link href={`/${locale}/english-speaking-mechanic`} className="btn btn-gold" style={{ background: 'transparent', border: '1px solid var(--gold)' }} title={hx.btnEnglish}>{hx.btnEnglish}</Link>
          <Link href={`/${locale}/fethiye-7-24-oto-cekici`} className="btn btn-gold" style={{ background: 'transparent', border: '1px solid var(--gold)' }} title={hx.btnTow}>{hx.btnTow}</Link>
          <Link href={`/${locale}/seffaf-fiyatlandirma`} className="btn btn-gold" style={{ background: 'transparent', border: '1px solid var(--gold)' }} title={hx.btnPricing}>{hx.btnPricing}</Link>
          <Link href={`/${locale}/otomatik-sanziman-tamiri`} className="btn btn-gold" style={{ background: 'transparent', border: '1px solid var(--gold)' }} title={hx.btnGearbox}>{hx.btnGearbox}</Link>
        </div>
      </Reveal>

      {/* Google Photos Gallery */}
      <section className="services-section section-dark">
        <Gallery locale={locale} />
      </section>

      {/* Contact & Map Section */}
      <section id="iletisim" className="services-section container">
        <h2 style={{ textAlign: 'center', marginBottom: '3rem' }}>{t('contactTitle')}</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          <div className="glass-panel">
            <h3 style={{ color: 'var(--accent-gold)' }}>{t('contactInfoTitle')}</h3>
            <p><strong>{hx.addressLabel}</strong> {t('contactAddress')}</p>
            <p><strong>{t('contactPhone1')}</strong> <a href={`tel:${businessData.telephone}`} style={{ color: '#93c5fd', textDecoration: 'underline', textUnderlineOffset: '3px' }}>{businessData.telephoneDisplay}</a></p>
            <p><strong>{t('contactPhone3')}</strong> <a href={`tel:${businessData.telephoneSecondary}`} style={{ color: 'var(--text-light)' }}>{businessData.telephoneSecondaryDisplay}</a></p>
            <p><strong>{t('contactPhone2')}</strong> <a href={`tel:${businessData.telephoneLandline}`} style={{ color: 'var(--text-light)' }}>{businessData.telephoneLandlineDisplay}</a></p>
            <p><strong>{hx.hoursLabel}</strong> {t('contactHours')}</p>
            <div style={{ marginTop: '2rem' }}>
              <a href={`https://wa.me/905548812021?text=${encodeURIComponent(ui.waMessage)}`} className="btn btn-gold" style={{ display: 'block', textAlign: 'center' }} target="_blank" rel="noopener noreferrer">
                {t('contactWhatsappBtn')}
              </a>
            </div>
          </div>
          <div style={{ borderRadius: '16px', overflow: 'hidden', minHeight: '320px' }}>
            <MapFacade locale={locale} />
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <Reveal className="services-section container" style={{ paddingTop: '1rem', paddingBottom: '3rem' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '3rem', fontSize: '2.5rem' }}>{t('faqTitle')}</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '800px', margin: '0 auto' }}>
          {hx.faqs.map((item, idx) => (
            <div key={idx} className="glass-panel" style={{ padding: '2rem' }}>
              <h3 style={{ marginBottom: '1rem', color: 'var(--text-light)', fontSize: '1.3rem' }}>{item.q}</h3>
              <p style={{ marginBottom: 0 }}>{item.a}</p>
            </div>
          ))}
        </div>
      </Reveal>

      {/* SEO Content Block */}
      <Reveal delay={1} className="services-section container" style={{ paddingTop: '1rem', paddingBottom: '3rem', borderTop: '1px solid var(--glass-border)' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '2rem', fontSize: '1.8rem' }}>{t('seoBlockTitle')}</h2>
        <div style={{ color: 'var(--text-light)', lineHeight: '1.8', fontSize: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <p>{t('seoBlockP1')}</p>
          <p>{t('seoBlockP2')}</p>
          <p>{t('seoBlockP3')}</p>
        </div>
      </Reveal>

      {/* Footer */}
      <footer style={{ padding: '3rem 0', textAlign: 'center', borderTop: '1px solid var(--glass-border)' }}>
        <div className="container">
          <h3 style={{ color: 'var(--text-light)' }}>BURSALI OTO SERVİS</h3>
          <p>{t('footerAddress')}</p>
          <p style={{ margin: '0.75rem 0' }}>
            <a href={`tel:${businessData.telephone}`} style={{ color: 'var(--text-light)' }}>{businessData.telephoneDisplay}</a>
            {' · '}
            <a href={`tel:${businessData.telephoneSecondary}`} style={{ color: 'var(--text-light)' }}>{businessData.telephoneSecondaryDisplay}</a>
            {' · '}
            <a href={`tel:${businessData.telephoneLandline}`} style={{ color: 'var(--text-light)' }}>{businessData.telephoneLandlineDisplay}</a>
          </p>
          
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', margin: '1.5rem 0', flexWrap: 'wrap' }}>
            <Link href={`/${locale}/hakkimizda`} title={t('footerAbout')} style={{ color: 'var(--text-light)', textDecoration: 'none', padding: '12px 0', minWidth: '48px', display: 'inline-block' }}>{t('footerAbout')}</Link>
            <Link href={`/${locale}/seffaf-fiyatlandirma`} title={t('footerPricing')} style={{ color: 'var(--text-light)', textDecoration: 'none', padding: '12px 0', minWidth: '48px', display: 'inline-block' }}>{t('footerPricing')}</Link>
            <Link href={`/${locale}/kutuphane`} title={t('footerFaults')} style={{ color: 'var(--text-light)', textDecoration: 'none', padding: '12px 0', minWidth: '48px', display: 'inline-block' }}>{t('footerFaults')}</Link>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', margin: '1.5rem 0', flexWrap: 'wrap' }}>
            <a href="https://www.instagram.com/bursaliotoserviss" target="_blank" rel="noopener noreferrer" title="Instagram Profilimiz" style={{ color: 'var(--accent-gold)', padding: '12px 0', minWidth: '48px', display: 'inline-block' }}>Instagram</a>
            <a href="https://facebook.com/bursaliotoservis" target="_blank" rel="noopener noreferrer" title="Facebook Profilimiz" style={{ color: 'var(--accent-gold)', padding: '12px 0', minWidth: '48px', display: 'inline-block' }}>Facebook</a>
            <a href="https://twitter.com/bursalioto" target="_blank" rel="noopener noreferrer" title="X (Twitter) Profilimiz" style={{ color: 'var(--accent-gold)', padding: '12px 0', minWidth: '48px', display: 'inline-block' }}>X (Twitter)</a>
          </div>

          <p style={{ fontSize: '0.9rem', color: 'var(--text-light)' }}>
            {t('footerCopyright', { year: new Date().getFullYear() })}
          </p>
        </div>
      </footer>


      {/* FAQ Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": hx.faqs.map((item) => ({
              "@type": "Question",
              "name": item.q,
              "acceptedAnswer": {
                "@type": "Answer",
                "text": item.a,
              },
            })),
          })
        }}
      />
    </main>
  )
}
