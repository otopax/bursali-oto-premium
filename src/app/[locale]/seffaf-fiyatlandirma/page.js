import { buildSEOContract } from '@/lib/seo/canonical';

const COPY = {
  tr: {
    title: 'Şeffaf Fiyatlandırma Politikası | Bursalı Oto Servis Fethiye',
    description: 'Fethiye özel servis fiyatları: sürpriz maliyet yok, işe başlamadan yazılı teklif ve onay süreci, OEM spesifikasyonlu parça seçenekleri.',
    badge: 'Şeffaflık Taahhüdümüz',
    h1: 'Şeffaf Fiyatlandırma',
    lead: 'Bursalı Oto Servis\'te sonradan çıkan gizli masraf yoktur. Aracınıza yapılacak işlemleri, kullanılacak parça ve yağ kalemlerini işe başlamadan yazılı teklif olarak sunar, siz onaylamadan hiçbir işleme başlamayız.',
    sub: 'Aracınızın bakımı sürpriz faturaya dönüşmemeli. Parça ve işçilik kırılımını işe başlamadan net biçimde paylaşırız.',
    steps: [
      { title: '1. Marka Cihazlarıyla Teşhis', text: 'Aracınız ISTA, XENTRY, ODIS veya PIWIS gibi marka cihazlarına bağlanır; arızanın kaynağı somut verilerle belirlenip size sunulur.' },
      { title: '2. Yazılı Teklif & Ön Onay', text: 'OEM spesifikasyonuna uygun veya güvenilirliği kanıtlanmış parça seçenekleri ile işçilik bedeli WhatsApp veya yazılı form üzerinden onayınıza sunulur.' },
      { title: '3. Onaysız Ek İşlem Yok', text: 'Onarım sırasında öngörülemeyen ek bir ihtiyaç ortaya çıkarsa işlem durdurulur, fotoğraf/video ile bilgi verilip yeni onayınız alınmadan devam edilmez.' },
    ],
    faqHeading: 'Sıkça Sorulan Sorular (SSS)',
    faqs: [
      { q: 'Yabancı misafirler veya farklı şehir plakalılar için ayrı fiyat mı uygulanıyor?', a: 'Hayır. Fethiye yerlisine uygulanan standart işçilik ve parça fiyatlandırması yerli/yabancı tüm araç sahipleri için aynıdır.' },
      { q: 'Ödeme seçenekleri nelerdir?', a: 'Kredi kartı, banka havalesi (EFT/FAST) ve nakit ödeme kabul edilmektedir.' },
      { q: 'İşlem sonrası garanti nasıl belirlenir?', a: 'Garanti kapsamı ve süresi yapılan işleme ve tercih edilen parçaya göre değişir; işe başlamadan önce yazılı teklifte açıkça belirtilir.' },
    ],
    ctaTitle: 'Şasi Numaranızla Yazılı Teklif Alın',
    ctaDesc: 'Aracınızın 17 haneli şasi numarasını (VIN) ve talebinizi WhatsApp hattımıza iletin, size özel net yazılı teklifi hazırlayalım.',
    ctaBtn: 'WhatsApp Üzerinden Teklif Al',
    waText: 'Merhaba, aracım için şeffaf yazılı fiyat teklifi almak istiyorum. Şasi numaramı paylaşabilirim.',
  },
  en: {
    title: 'Transparent Pricing Policy | Bursali Auto Repair Fethiye',
    description: 'Clear auto repair pricing in Fethiye with no hidden extras: brand diagnostics first, written quote before work begins, and explicit customer approval.',
    badge: 'Our Pricing Commitment',
    h1: 'Transparent Pricing',
    lead: 'At Bursalı Oto Servis there are no hidden extras or surprise add-ons. We send an itemised written quote covering parts, fluids, and labour upfront—and we never start work without your explicit approval.',
    sub: 'Servicing your car should never come with guesswork on the bill. Everything is agreed in writing before tools touch your vehicle.',
    steps: [
      { title: '1. Brand Diagnostics First', text: 'Your car is checked with dedicated brand systems (ISTA, XENTRY, ODIS, PIWIS, DIAGBOX, VIDA) so we diagnose accurately instead of guessing.' },
      { title: '2. Written Quote & Approval', text: 'We share OEM-spec or proven-quality part options and labour in writing via WhatsApp or at the desk before starting any repair.' },
      { title: '3. No Unapproved Extras', text: 'If an unexpected issue is discovered mid-job, we pause immediately, send photo/video evidence, and wait for your confirmation.' },
    ],
    faqHeading: 'Frequently Asked Questions',
    faqs: [
      { q: 'Do you charge different prices for expats or holidaymakers?', a: 'No. The exact same standard parts and labour rates apply equally to Fethiye locals, expats, and visitors.' },
      { q: 'What payment methods are accepted?', a: 'We accept credit/debit cards, bank transfers, and cash.' },
      { q: 'How are warranty terms handled?', a: 'Warranty scope and duration depend on the specific repair and part choice, and are stated clearly in writing before work starts.' },
    ],
    ctaTitle: 'Request a Written Quote by VIN',
    ctaDesc: 'Send your 17-digit VIN (chassis number) and symptoms via WhatsApp so we can confirm exact parts and prepare your written quote.',
    ctaBtn: 'Get a Written Quote on WhatsApp',
    waText: 'Hello, I would like an upfront written quote for my vehicle in Fethiye. I can share my 17-digit VIN.',
  },
  ru: {
    title: 'Прозрачная политика цен | Bursalı Oto Servis Фетхие',
    description: 'Прозрачное ценообразование в автосервисе в Фетхие: сначала диагностика, затем письменная смета, без скрытых доплат и работ без согласия.',
    badge: 'Принцип прозрачности',
    h1: 'Прозрачное ценообразование',
    lead: 'В сервисе Bursalı Oto нет скрытых доплат и неожиданных сумм. Мы заранее предоставляем письменную смету с перечнем работ, деталей и масел — без вашего подтверждения ремонт не начинается.',
    sub: 'Обслуживание автомобиля должно быть предсказуемым. Все позиции согласовываются письменно до старта работ.',
    steps: [
      { title: '1. Диагностика марочным сканером', text: 'Проверяем автомобиль на профильных системах (ISTA, XENTRY, ODIS, PIWIS), чтобы точно выявить причину до расчёта.' },
      { title: '2. Письменная смета и согласование', text: 'Направляем в WhatsApp список деталей и жидкостей уровня OEM и стоимость работ до начала ремонта.' },
      { title: '3. Никаких доплат без согласия', text: 'Если в процессе выявляется скрытый дефект, работы приостанавливаются до вашего одобрения с фото/видео подтверждением.' },
    ],
    faqHeading: 'Частые вопросы (FAQ)',
    faqs: [
      { q: 'Отличаются ли цены для иностранцев и туристов?', a: 'Нет. Действуют единые прозрачные расценки на запчасти и работы для местных жителей, резидентов и гостей региона.' },
      { q: 'Какие способы оплаты принимаются?', a: 'Банковские карты, банковский перевод и наличные.' },
      { q: 'Как оформляются условия гарантии?', a: 'Срок и объём гарантии зависят от вида работ и выбранных деталей и указываются письменно до начала ремонта.' },
    ],
    ctaTitle: 'Запросить расчёт по VIN в WhatsApp',
    ctaDesc: 'Отправьте 17-значный VIN автомобиля и описание задачи в WhatsApp — подготовим точную письменную смету.',
    ctaBtn: 'Получить смету в WhatsApp',
    waText: 'Здравствуйте! Хочу получить письменную смету на обслуживание в Фетхие. Готов отправить VIN.',
  },
  uk: {
    title: 'Прозора політика цін | Bursalı Oto Servis Фетхіє',
    description: 'Прозорі ціни на автосервіс у Фетхіє: спочатку діагностика, далі письмовий кошторис і жодних прихованих доплат без вашого погодження.',
    badge: 'Принцип прозорості',
    h1: 'Прозоре ціноутворення',
    lead: 'У сервісі Bursalı Oto немає прихованих доплат. Ми надаємо письмовий кошторис із переліком деталей, олив і робіт до старту — без вашої згоди ремонт не розпочинається.',
    sub: 'Обслуговування автомобіля має бути зрозумілим і прогнозованим на кожному етапі.',
    steps: [
      { title: '1. Діагностика марочним обладнанням', text: 'Підключаємо профільний сканер (ISTA, XENTRY, ODIS, PIWIS), щоб визначити точну причину несправності.' },
      { title: '2. Письмовий кошторис і погодження', text: 'Надсилаємо у WhatsApp перелік запчастин і рідин стандарту OEM та вартість робіт до початку.' },
      { title: '3. Жодних робіт без погодження', text: 'Якщо виникають додаткові обставини, ми зупиняємо роботу, надсилаємо фото/відео та чекаємо на ваше підтвердження.' },
    ],
    faqHeading: 'Часті запитання (FAQ)',
    faqs: [
      { q: 'Чи є окремі ціни для іноземців?', a: 'Ні. Стандартні розцінки однакові для місцевих жителів, експатів та гостей регіону.' },
      { q: 'Які варіанти оплати доступні?', a: 'Приймаємо банківські картки, безготівковий переказ і готівку.' },
      { q: 'Як визначається гарантія?', a: 'Умови гарантії залежать від характеру робіт і вибраних деталей та фіксуються письмово до старту.' },
    ],
    ctaTitle: 'Отримати розрахунок за VIN у WhatsApp',
    ctaDesc: 'Надішліть 17-значний VIN автомобіля та запит у WhatsApp — підготуємо письмову пропозицію.',
    ctaBtn: 'Отримати кошторис у WhatsApp',
    waText: 'Добрий день! Хочу отримати письмовий кошторис на сервіс у Фетхіє. Готовий надіслати VIN.',
  },
  ar: {
    title: 'سياسة التسعير الشفافة | بورصالي أوتو سيرفس فتحية',
    description: 'أسعار صيانة واضحة في فتحية بدون رسوم خفية: فحص أولي بأجهزة العلامة التجارية ثم عرض سعر مكتوب وموافقة مسبقة قبل أي عمل.',
    badge: 'التزامنا بالشفافية',
    h1: 'تسعير شفاف بدون مفاجآت',
    lead: 'في مركز بورصالي أوتو لا توجد مصاريف مخفية. نرسل لك عرض سعر مكتوباً يوضح القطع والزيوت وأجور العمل قبل البدء، ولا نبدأ أي إصلاح دون موافقتك.',
    sub: 'صيانة سيارتك يجب أن تكون واضحة بالكامل منذ اللحظة الأولى.',
    steps: [
      { title: '1. الفحص المخصص أولاً', text: 'نفحص السيارة بأجهزة العلامة التجارية (ISTA و XENTRY و ODIS و PIWIS) لتحديد السبب بدقة دون تخمين.' },
      { title: '2. عرض سعر مكتوب وموافقة مسبقة', text: 'نرسل قائمة القطع والزيوت بمواصفات OEM وأجور العمل عبر واتساب قبل بدء أي خطوة.' },
      { title: '3. لا إضافات دون إذنك', text: 'إذا ظهر عطل إضافي أثناء العمل، نتوقف ونرسل لك صوراً أو فيديو وننتظر موافقتك قبل المتابعة.' },
    ],
    faqHeading: 'الأسئلة الشائعة',
    faqs: [
      { q: 'هل تختلف الأسعار للسياح والمقيمين؟', a: 'لا، نطبق نفس قائمة الأسعار القياسية بشفافية على جميع العملاء دون تمييز.' },
      { q: 'ما طرق الدفع المتاحة؟', a: 'نقبل البطاقات البنكية والتحويل البنكي والدفع النقدي.' },
      { q: 'كيف تُحدد شروط الضمان؟', a: 'تختلف مدة ونطاق الضمان حسب نوع الإصلاح والقطع المختارة وتُذكر خطياً في العرض قبل التنفيذ.' },
    ],
    ctaTitle: 'اطلب عرض سعر مكتوباً عبر رقم الشاصي',
    ctaDesc: 'أرسل رقم الشاصي (VIN) المكوّن من 17 خانة وتفاصيل الطلب عبر واتساب لنرسل لك العرض المكتوب.',
    ctaBtn: 'اطلب عرض السعر عبر واتساب',
    waText: 'مرحباً، أرغب في الحصول على عرض سعر مكتوب لسيارتي في فتحية وسأشارك رقم الشاصي (VIN).',
  },
};

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const c = COPY[locale] || COPY.tr;

  return buildSEOContract({
    locale,
    path: '/seffaf-fiyatlandirma',
    title: c.title,
    description: c.description,
  });
}

export default async function TransparentPricingPage({ params }) {
  const { locale } = await params;
  const c = COPY[locale] || COPY.tr;
  const waHref = `https://wa.me/905548812021?text=${encodeURIComponent(c.waText)}`;

  const jsonLd = {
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
  };

  return (
    <main style={{ minHeight: '100vh', paddingTop: '120px', background: '#0f172a' }}>
      <section style={{ textAlign: 'center', padding: '2rem 1rem', marginBottom: '3rem' }}>
        <span className="badge" style={{ marginBottom: '1rem', display: 'inline-block', background: 'rgba(212, 175, 55, 0.1)', color: 'var(--accent-gold)' }}>
          {c.badge}
        </span>
        <h1 style={{ fontSize: '3rem', color: '#f8fafc', marginBottom: '1.5rem' }}>{c.h1}</h1>

        <div className="answer-first-block container" style={{ backgroundColor: 'rgba(255, 215, 0, 0.05)', padding: '1.5rem', borderRadius: '8px', borderLeft: '4px solid var(--accent-gold)', textAlign: 'start', maxWidth: '800px', margin: '0 auto 2rem auto' }}>
          <p style={{ fontSize: '1.2rem', lineHeight: '1.6', margin: 0, color: '#f8fafc' }}>
            <strong>{c.lead}</strong>
          </p>
        </div>

        <p style={{ maxWidth: '800px', margin: '0 auto', color: '#94a3b8', fontSize: '1.2rem', lineHeight: '1.6' }}>
          {c.sub}
        </p>
      </section>

      <section className="container" style={{ marginBottom: '4rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          {c.steps.map((st, idx) => (
            <div
              key={idx}
              className="glass-panel"
              style={{
                padding: '2.5rem',
                borderTop: `4px solid ${idx === 0 ? 'var(--accent-gold)' : idx === 1 ? 'var(--accent-blue)' : '#10b981'}`,
              }}
            >
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'white' }}>{st.title}</h3>
              <p style={{ color: '#cbd5e1', lineHeight: '1.6' }}>{st.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container" style={{ marginBottom: '5rem' }}>
        <h2 style={{ marginBottom: '1.5rem', color: 'var(--accent-gold)', textAlign: 'center' }}>{c.faqHeading}</h2>
        <div className="faq-section" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '800px', margin: '0 auto' }}>
          {c.faqs.map((item, i) => (
            <div key={i}>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: 'white' }}>{item.q}</h3>
              <p style={{ color: '#cbd5e1' }}>{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section style={{ background: 'linear-gradient(180deg, rgba(15,23,42,0) 0%, rgba(212,175,55,0.05) 100%)', padding: '4rem 0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '2rem', color: 'white', marginBottom: '1.5rem' }}>{c.ctaTitle}</h2>
          <p style={{ color: '#94a3b8', fontSize: '1.1rem', margin: '0 auto 2.5rem auto', maxWidth: '600px' }}>{c.ctaDesc}</p>
          <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn btn-gold" style={{ padding: '1rem 3rem', fontSize: '1.2rem' }}>
            {c.ctaBtn}
          </a>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </main>
  );
}
