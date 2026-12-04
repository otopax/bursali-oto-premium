import Link from 'next/link';
import { buildSEOContract } from '@/lib/seo/canonical';
import PremiumWorkshopMatrix from '@/components/PremiumWorkshopMatrix';

const COPY = {
  tr: {
    title: 'Fethiye Otomatik Şanzıman | Yazılı Teklif & Adaptasyon | Bursalı Oto',
    description: 'Fethiye\'de ZF, DSG, 7G/9G-Tronic, EAT6/EAT8 ve EDC otomatik şanzıman bakımı. OEM yağ, karter-filtre ve marka cihazlı adaptasyon. Önce teşhis, sonra yazılı teklif.',
    h1: 'Fethiye Otomatik Şanzıman Bakımı ve Revizyonu',
    leadStrong: 'Evet, Fethiye\'de ZF 6HP/8HP/9HP, Mercedes 7G/9G-Tronic, VAG DSG/S-Tronic, Aisin EAT6/EAT8 ve Renault EDC dahil tüm otomatik şanzıman tiplerinin bakım ve revizyonunu yapıyoruz.',
    leadRest: ' Vites geçişlerinde vuruntu, titreme, gecikme veya mekatronik arızası yaşıyorsanız, 1986\'dan beri süren aile ustalığımızla önce marka cihazlarıyla teşhis yapıyor, işe başlamadan yazılı teklif sunuyoruz.',
    intro: 'Her şanzıman mimarisi (karter entegre filtre, harici kartuş veya gövde içi dahili filtre) farklı OEM yağ ve sıcaklık prosedürü gerektirir. Doğru spesifikasyonda yağ ile bakım yaptıktan sonra mutlaka marka cihazlarıyla seviye kontrolü, temel ayar ve adaptasyon tamamlanır.',
    specHeading: 'Uzmanlık Alanlarımız',
    specs: [
      { title: 'OEM Spesifikasyonlu Yağ & Karter-Filtre Bakımı:', text: 'ZF Lifeguard 6/8/9, MB BeVo 236.14/15/17/21/22, VAG G 052/055, Aisin AW-1/AW-2 ve Renault DC4/DW5/DW6 yağları ile karter-filtre bakımı.' },
      { title: 'Yağ Değişimi Sonrası Marka Cihazlı Adaptasyon:', text: 'BMW ISTA, Mercedes XENTRY, VAG ODIS, Porsche PIWIS, PSA DIAGBOX, Opel GDS2, Renault CLIP, Volvo VIDA ve Land Rover SDD/PATHFINDER ile sıcaklık ayarı, temel kalibrasyon ve sürüş testi.' },
      { title: 'Çift Kavrama & Mekatronik Revizyonu:', text: 'DSG DQ200/DQ250/DQ381/DQ500, Audi DL501/DL382, Porsche PDK, 7G-DCT ve EDC kavramaları ile basınç tüpü/kart onarımı.' },
      { title: 'Şeffaf Dahili Filtre Yaklaşımı:', text: 'EAT6/EAT8 ve gövde içi filtreli kutularda gövde açılmadan sahte filtre vaadi vermeden doğru sıcaklıkta kontrollü yağ tazeleme.' },
    ],
    faqHeading: 'Sıkça Sorulan Sorular (SSS)',
    faqs: [
      {
        q: 'DSG ve S-Tronic mekatronik arızası tamir edilebilir mi?',
        a: 'Evet. ODIS cihazıyla arıza ve basınç değerleri doğrulandıktan sonra çatlak basınç tüpü, kart veya selenoid sorunları işlem öncesi yazılı teklif ve onayınızla onarılıp temel ayarları yapılır.',
      },
      {
        q: 'Şanzımandaki vuruntu veya gecikme neden olur?',
        a: 'Vites geçişlerindeki vuruntu genellikle özelliğini kaybetmiş veya yanlış seçilmiş şanzıman yağı, valf gövdesi basıncı, selenoid aşınması ya da kavrama kalibrasyonu kaymasından kaynaklanır. Şasi numarası (VIN) ve cihazlı teşhisle kök neden belirlenir.',
      },
      {
        q: 'Yağ değişiminden sonra neden adaptasyon ve cihaz kontrolü gerekir?',
        a: 'Yeni yağın viskozitesi ve seviyesi sıcaklığa (genellikle 35–45°C penceresi) doğrudan bağlıdır. Yağ değişimi sonrası marka cihazıyla taşma seviyesi doğrulanıp aşınma sayacı ve kavrama noktaları sıfırlanmazsa vuruntu devam edebilir.',
      },
      {
        q: 'İşlem süresi ve garanti koşulları nasıl işler?',
        a: 'Periyodik yağ ve filtre bakımları aynı gün içinde, mekatronik veya kapsamlı revizyonlar parça teminine göre planlanır. Garanti kapsamı yapılan işe ve seçilen parçaya göre değişir; tüm şartlar işe başlamadan yazılı teklifte belirtilir.',
      },
    ],
    callBtn: 'Şanzıman Ustasıyla Görüş: +90 554 881 20 21',
    waBtn: 'WhatsApp ile Şasi (VIN) Gönder',
    waText: 'Merhaba, otomatik şanzıman bakımı / arıza tespiti için şasi numaramı ve aracımın bilgilerini paylaşmak istiyorum.',
    homeBtn: 'Ana Sayfaya Dön',
    serviceName: 'Otomatik Şanzıman Bakımı ve Revizyonu',
    serviceDesc: 'Fethiye\'de ZF, DSG, 7G/9G-Tronic, EAT6/EAT8 ve EDC otomatik şanzımanlarda OEM yağ bakımı, arıza tespiti ve marka cihazlı adaptasyon.',
  },
  en: {
    title: 'Fethiye Automatic Gearbox Service | Written Quote | Bursali Oto',
    description: 'Automatic transmission service in Fethiye for ZF, DSG, 7G/9G-Tronic, EAT6/EAT8 & EDC. OEM-spec fluids, pan/filter kits & brand diagnostic adaptation.',
    h1: 'Fethiye Automatic Transmission Service & Rebuild',
    leadStrong: 'Yes, we service and rebuild automatic transmissions in Fethiye including ZF 6HP/8HP/9HP, Mercedes 7G/9G-Tronic, VAG DSG/S-Tronic, Aisin EAT6/EAT8, and Renault EDC.',
    leadRest: ' If you notice hard shifts, shuddering, delayed engagement, or gearbox warning lights, our family-run workshop since 1986 diagnoses with brand-specific systems first and provides a clear written quote before any work.',
    intro: 'Every transmission architecture—integrated pan filter, external cartridge, or internal non-serviceable filter—requires its exact OEM fluid specification and thermal fill procedure. After servicing, level verification, counter resets, and clutch/shift adaptations are completed with dedicated brand diagnostics.',
    specHeading: 'Core Transmission Services',
    specs: [
      { title: 'OEM-Spec Fluid & Pan-Filter Service:', text: 'Exact manufacturer specs including ZF Lifeguard 6/8/9, MB BeVo 236.14/15/17/21/22, VAG G 052/055, Aisin AW-1/AW-2, and Renault DC4/DW5/DW6.' },
      { title: 'Post-Service Brand Diagnostic Adaptation:', text: 'Temperature-controlled level calibration, adaptation resets, and road verification with BMW ISTA, Mercedes XENTRY, VAG ODIS, Porsche PIWIS, PSA DIAGBOX, Opel GDS2, Renault CLIP, Volvo VIDA, and Land Rover SDD/PATHFINDER.' },
      { title: 'Dual-Clutch & Mechatronic Repair:', text: 'DQ200/DQ250/DQ381/DQ500, Audi DL501/DL382, Porsche PDK, 7G-DCT, and EDC clutch packs, accumulator/housing kits, and valve body repairs.' },
      { title: 'Transparent Internal-Filter Policy:', text: 'For EAT6/EAT8 and sealed internal-filter units, we explain honestly that the filter cannot be swapped externally and perform accurate temperature-checked fluid refreshes.' },
    ],
    faqHeading: 'Frequently Asked Questions',
    faqs: [
      {
        q: 'Can DSG and S-Tronic mechatronic faults be repaired instead of replacing the entire unit?',
        a: 'Yes. Once ODIS pressure and fault diagnostics confirm the root cause, cracked accumulator housings, control boards, or solenoids can often be rebuilt after your approval of a written quote.',
      },
      {
        q: 'What causes harsh shifting, shuddering, or delayed engagement?',
        a: 'Common causes include degraded or incorrect transmission fluid, low fluid level from pan/seal leaks, solenoid wear, or drifted clutch adaptations. We verify via VIN lookup and live diagnostic data first.',
      },
      {
        q: 'Why is diagnostic adaptation mandatory after a gearbox oil change?',
        a: 'Fluid level must be set within a strict temperature window (typically 35–45°C), and clutch/fluid wear counters must be recalibrated using the brand diagnostic tool for smooth shifting.',
      },
      {
        q: 'How do pricing and warranty terms work?',
        a: 'We confirm your exact gearbox code via your 17-digit VIN first, then send a written quote before work begins. Warranty terms vary by job and part choice and are stated in writing upfront.',
      },
    ],
    callBtn: 'Call Gearbox Specialist: +90 554 881 20 21',
    waBtn: 'Send VIN on WhatsApp',
    waText: 'Hello, I would like a written quote for automatic transmission service/diagnostics. I can share my 17-digit VIN.',
    homeBtn: 'Back to Home',
    serviceName: 'Automatic Transmission Service & Rebuild',
    serviceDesc: 'OEM-spec automatic gearbox fluid service, mechatronic repair and brand diagnostic adaptation in Fethiye.',
  },
  ru: {
    title: 'Сервис АКПП в Фетхие | Диагностика и адаптация | Bursalı Oto',
    description: 'Обслуживание и ремонт АКПП ZF, DSG, 7G/9G-Tronic, EAT6/EAT8 и EDC в Фетхие. Масла по допуску OEM, замена поддона-фильтра и адаптация марочным сканером.',
    h1: 'Обслуживание и ремонт АКПП в Фетхие',
    leadStrong: 'Да, в Фетхие мы обслуживаем и ремонтируем все основные типы АКПП: ZF 6HP/8HP/9HP, Mercedes 7G/9G-Tronic, VAG DSG/S-Tronic, Aisin EAT6/EAT8 и Renault EDC.',
    leadRest: ' При толчках, вибрациях, задержке переключений или ошибках коробки мы сначала проводим диагностику на марочном оборудовании и выдаём письменную смету до начала любых работ (работаем с 1986 года).',
    intro: 'Каждый тип коробки — со встроенным в поддон фильтром, сменным картриджем или внутренним фильтром — требует строго своего масла OEM и точной температуры выставления уровня. После замены масла мы обязательно выполняем контроль уровня, сброс счётчиков и адаптацию сканером.',
    specHeading: 'Наши направления по АКПП',
    specs: [
      { title: 'Обслуживание по допуску OEM:', text: 'Подбор строго по VIN: ZF Lifeguard 6/8/9, MB BeVo 236.14/15/17/21/22, VAG G 052/055, Aisin AW-1/AW-2, Renault DC4/DW5/DW6.' },
      { title: 'Компьютерная адаптация после замены масла:', text: 'Выставление уровня по температуре, сброс адаптаций и дорожный тест на BMW ISTA, Mercedes XENTRY, VAG ODIS, Porsche PIWIS, PSA DIAGBOX, Opel GDS2, Renault CLIP, Volvo VIDA и Land Rover SDD/PATHFINDER.' },
      { title: 'Роботы с двойным сцеплением и мехатроники:', text: 'Ремонт и обслуживание DSG DQ200/DQ250/DQ381/DQ500, Audi DL501/DL382, Porsche PDK, 7G-DCT и EDC.' },
      { title: 'Честный подход к АКПП с внутренним фильтром:', text: 'На EAT6/EAT8 и аналогичных коробках внутренний фильтр не меняется без разбора корпуса — мы открыто предупреждаем об этом и проводим контролируемое обновление масла.' },
    ],
    faqHeading: 'Частые вопросы (FAQ)',
    faqs: [
      {
        q: 'Можно ли отремонтировать мехатроник DSG / S-Tronic без замены узла целиком?',
        a: 'Да. После проверки давления и ошибок через ODIS повреждённый гидроаккумулятор, плата или соленоиды часто восстанавливаются с письменным согласованием стоимости.',
      },
      {
        q: 'Почему появляются пинки и задержки при переключении передач?',
        a: 'Основные причины — старое или неподходящее масло, утечка через поддон, загрязнение гидроблока или сбитые адаптации сцеплений. Начинаем с проверки VIN и чтения параметров сканером.',
      },
      {
        q: 'Зачем нужна адаптация сканером после замены масла в АКПП?',
        a: 'Уровень масла выставляется строго в температурном окне (обычно 35–45°C), а также требуется сброс счётчиков старения масла и базовые настройки коробки.',
      },
      {
        q: 'Как формируются цена и условия гарантии?',
        a: 'Сначала по 17-значному VIN определяем точный код АКПП и направляем письменную смету. Условия гарантии зависят от объёма работ и выбранных деталей и фиксируются письменно до старта.',
      },
    ],
    callBtn: 'Позвонить мастеру: +90 554 881 20 21',
    waBtn: 'Отправить VIN в WhatsApp',
    waText: 'Здравствуйте! Хочу узнать точную стоимость обслуживания/диагностики АКПП в Фетхие. Готов отправить VIN автомобиля.',
    homeBtn: 'На главную',
    serviceName: 'Обслуживание и ремонт АКПП в Фетхие',
    serviceDesc: 'Замена масла АКПП по допускам OEM, ремонт мехатроников DSG/ZF и адаптация марочным оборудованием в Фетхие.',
  },
  uk: {
    title: 'Сервіс АКПП у Фетхіє | Діагностика та адаптація | Bursalı Oto',
    description: 'Обслуговування та ремонт АКПП ZF, DSG, 7G/9G-Tronic, EAT6/EAT8 і EDC у Фетхіє. Оливи OEM, піддон-фільтр та адаптація марочним сканером.',
    h1: 'Обслуговування та ремонт АКПП у Фетхіє',
    leadStrong: 'Так, у Фетхіє ми обслуговуємо та ремонтуємо основні типи АКПП: ZF 6HP/8HP/9HP, Mercedes 7G/9G-Tronic, VAG DSG/S-Tronic, Aisin EAT6/EAT8 та Renault EDC.',
    leadRest: ' Якщо з’явилися поштовхи, вібрації, затримки перемикання або помилки коробки, ми спочатку проводимо діагностику марочним сканером і надаємо письмовий кошторис до початку робіт (сімейний сервіс з 1986 року).',
    intro: 'Кожна конструкція коробки — з інтегрованим у піддон фільтром, зовнішнім картриджем або внутрішнім фільтром — потребує точної оливи OEM та температурної процедури рівня. Після заміни обов’язково виконуються контроль рівня та адаптація.',
    specHeading: 'Наші напрямки з АКПП',
    specs: [
      { title: 'Обслуговування за допуском OEM:', text: 'Підбір за VIN: ZF Lifeguard 6/8/9, MB BeVo 236.14/15/17/21/22, VAG G 052/055, Aisin AW-1/AW-2, Renault DC4/DW5/DW6.' },
      { title: 'Діагностична адаптація після заміни оливи:', text: 'Контроль рівня за температурою та базові налаштування через BMW ISTA, Mercedes XENTRY, VAG ODIS, Porsche PIWIS, PSA DIAGBOX, Opel GDS2, Renault CLIP, Volvo VIDA та Land Rover SDD/PATHFINDER.' },
      { title: 'Подвійне зчеплення та мехатроніки:', text: 'DSG DQ200/DQ250/DQ381/DQ500, Audi DL501/DL382, Porsche PDK, 7G-DCT та EDC.' },
      { title: 'Прозорість щодо внутрішніх фільтрів:', text: 'У коробках типу EAT6/EAT8 фільтр знаходиться всередині корпусу — ми не обіцяємо неможливого, а виконуємо точне оновлення оливи.' },
    ],
    faqHeading: 'Часті запитання (FAQ)',
    faqs: [
      {
        q: 'Чи можна відремонтувати мехатронік DSG або S-Tronic без повної заміни?',
        a: 'Так, після перевірки тиску та помилок через ODIS ремонт гідроакумулятора, плати чи соленоїдів погоджується з вами письмово.',
      },
      {
        q: 'Чому виникають поштовхи та затримки в АКПП?',
        a: 'Найчастіше через стару або невідповідну оливу, падіння рівня, забруднення гідроблока чи збиті адаптації зчеплення.',
      },
      {
        q: 'Навіщо потрібна адаптація сканером після заміни оливи?',
        a: 'Рівень оливи виставляється в строгому температурному діапазоні (зазвичай 35–45°C), а лічильники зносу та точки схоплювання калібруються сканером.',
      },
      {
        q: 'Як формуються ціна та гарантія?',
        a: 'За 17-значним VIN уточнюємо код АКПП і надсилаємо письмову пропозицію до старту. Умови гарантії залежать від типу робіт та деталей і фіксуються письмово.',
      },
    ],
    callBtn: 'Зателефонувати майстру: +90 554 881 20 21',
    waBtn: 'Надіслати VIN у WhatsApp',
    waText: 'Добрий день! Хочу отримати письмовий розрахунок обслуговування/діагностики АКПП у Фетхіє. Готовий надіслати VIN.',
    homeBtn: 'На головну',
    serviceName: 'Обслуговування та ремонт АКПП у Фетхіє',
    serviceDesc: 'Сервіс АКПП ZF, DSG, 7G/9G-Tronic, EAT6/EAT8 за допусками OEM та адаптація у Фетхіє.',
  },
  ar: {
    title: 'صيانة ناقل الحركة الأوتوماتيكي في فتحية | عرض مكتوب | بورصالي أوتو',
    description: 'صيانة وإصلاح ناقل الحركة الأوتوماتيكي ZF و DSG و 7G/9G-Tronic و EAT6/EAT8 في فتحية بزيوت OEM وضبط عبر أجهزة الفحص المخصصة.',
    h1: 'صيانة وتجديد ناقل الحركة الأوتوماتيكي في فتحية',
    leadStrong: 'نعم، نقدم في فتحية خدمة صيانة وإصلاح جميع أنواع نواقل الحركة الأوتوماتيكية مثل ZF 6HP/8HP/9HP ومرسيدس 7G/9G-Tronic ومجموعة VAG DSG/S-Tronic و Aisin EAT6/EAT8 ورينو EDC.',
    leadRest: ' عند ملاحظة نتعة أو تأخير في التعشيق أو اهتزاز، نبدأ أولاً بالفحص بأجهزة العلامة التجارية ثم نقدّم عرض سعر مكتوباً قبل أي عمل (ورشة عائلية منذ 1986).',
    intro: 'كل تصميم لناقل الحركة — سواء بفلتر مدمج في الكارتير أو فلتر خارجي أو فلتر داخلي — يتطلب زيت OEM محدداً ودرجة حرارة قياس دقيقة، مع إتمام المعايرة والبرمجة بعد تغيير الزيت.',
    specHeading: 'مجالات تخصصنا في نواقل الحركة',
    specs: [
      { title: 'زيوت وفلاتر بمواصفات OEM:', text: 'تحديد الزيت بدقة عبر رقم الشاصي: ZF Lifeguard 6/8/9 و MB BeVo و VAG G 052/055 و Aisin AW-1/AW-2 و Renault DC4/DW5/DW6.' },
      { title: 'المعايرة الإلكترونية بعد تغيير الزيت:', text: 'ضبط المستوى حسب الحرارة وإعادة معايرة القابض عبر BMW ISTA و Mercedes XENTRY و VAG ODIS و Porsche PIWIS و DIAGBOX و GDS2 و CLIP و VIDA و SDD/PATHFINDER.' },
      { title: 'صيانة القابض المزدوج والميكاترونيك:', text: 'إصلاح نواقل DSG DQ200/DQ250/DQ381/DQ500 و Audi DL501/DL382 و Porsche PDK و 7G-DCT.' },
      { title: 'الشفافية في الفلاتر الداخلية:', text: 'في نواقل EAT6/EAT8 ذات الفلتر الداخلي غير القابل للتغيير من الخارج، نوضح ذلك بشفافية ونجري تجديداً دقيقاً للزيت حسب الحرارة.' },
    ],
    faqHeading: 'الأسئلة الشائعة',
    faqs: [
      {
        q: 'هل يمكن إصلاح وحدة الميكاترونيك في DSG / S-Tronic دون تغييرها بالكامل؟',
        a: 'نعم، بعد الفحص بجهاز ODIS وتأكيد مصدر العطل، غالباً ما يتم إصلاح أسطوانة الضغط أو اللوحة الإلكترونية بتكلفة أوفر بعد موافقتك على العرض المكتوب.',
      },
      {
        q: 'ما سبب النتعة أو التأخير عند تبديل السرعات؟',
        a: 'غالباً ما يعود ذلك إلى تآكل أو عدم ملاءمة زيت الناقل أو نقص مستواه أو اتساخ الصمامات أو حاجة القابض لإعادة المعايرة.',
      },
      {
        q: 'لماذا تلزم المعايرة بالجهاز بعد تغيير زيت القير؟',
        a: 'قياس مستوى الزيت يتم ضمن نطاق حراري محدد (غالباً 35–45°C)، كما يجب تصفير عدادات التآكل وضبط نقاط القابض لضمان نعومة التبديل.',
      },
      {
        q: 'كيف يتم تحديد السعر وشروط الضمان؟',
        a: 'نتحقق أولاً من رمز القير عبر رقم الشاصي (VIN) ونرسل عرضاً مكتوباً قبل البدء. تختلف شروط الضمان حسب نوع العمل والقطع وتُذكر خطياً في العرض.',
      },
    ],
    callBtn: 'اتصل بفني نواقل الحركة: +90 554 881 20 21',
    waBtn: 'أرسل رقم الشاصي عبر واتساب',
    waText: 'مرحباً، أرغب في فحص أو صيانة ناقل الحركة الأوتوماتيكي في فتحية وسأشارك رقم الشاصي (VIN).',
    homeBtn: 'العودة للرئيسية',
    serviceName: 'صيانة وإصلاح ناقل الحركة الأوتوماتيكي',
    serviceDesc: 'صيانة نواقل ZF و DSG و 7G/9G-Tronic و EAT6/EAT8 في فتحية بزيوت OEM وضبط إلكتروني.',
  },
};

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const c = COPY[locale] || COPY.tr;

  return buildSEOContract({
    locale,
    path: '/otomatik-sanziman-tamiri',
    title: c.title,
    description: c.description,
  });
}

export default async function TransmissionPage({ params }) {
  const { locale } = await params;
  const c = COPY[locale] || COPY.tr;
  const waHref = `https://wa.me/905548812021?text=${encodeURIComponent(c.waText)}`;

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: c.serviceName,
      description: c.serviceDesc,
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

          <h2 style={{ marginBottom: '1rem', color: 'var(--text-light)' }}>{c.specHeading}</h2>
          <ul style={{ listStyleType: 'disc', marginInlineStart: '2rem', fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '2rem' }}>
            {c.specs.map((sp, i) => (
              <li key={i}>
                <strong>{sp.title}</strong> {sp.text}
              </li>
            ))}
          </ul>

          <PremiumWorkshopMatrix locale={locale} />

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
            <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn btn-gold">{c.waBtn}</a>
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
