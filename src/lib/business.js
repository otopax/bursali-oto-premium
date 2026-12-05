// AI Ajanları ve Arama Motorları için Tek Kaynak (Single Source of Truth)
// Tüm JSON-LD (Schema), llms.txt ve iletişim formları bu veriyi okur.
// Tutarlılık, yapay zeka botlarının (ChatGPT, Claude) işletmeyi tanıması için kritiktir.

export const BUSINESS_NAME = "Bursalı Oto Servis";
export const BUSINESS_STREET = "Taşyaka, 264. Sk. Sanayi Sitesi 1/2";
export const BUSINESS_ADDRESS_LINE = "Taşyaka, 264. Sk. Sanayi Sitesi 1/2, 48300 Fethiye/Muğla";
export const WORKSHOP_OPENS = "08:30";
export const WORKSHOP_CLOSES = "19:30";
export const WORKSHOP_DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
export const WORKSHOP_HOURS_TEXT = "Mo-Sa 08:30-19:30";

export const businessData = {
  name: BUSINESS_NAME,
  alternateName: BUSINESS_NAME,
  description: "Fethiye premium oto servis. ISTA, XENTRY, PIWIS ve ODIS ile BMW, Mercedes, Audi, VW ve Porsche tamiri. 7/24 yol yardımı ve yazılı teklif.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.bursaliotoservis.com'),
  logo: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://www.bursaliotoservis.com'}/bg.webp`,
  image: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://www.bursaliotoservis.com'}/bg.webp`,
  telephone: "+905548812021",
  telephoneDisplay: "+90 554 881 20 21",
  telephoneSecondary: "+905559761181",
  telephoneSecondaryDisplay: "+90 555 976 11 81",
  telephoneLandline: "+902526141586",
  telephoneLandlineDisplay: "+90 252 614 15 86",
  hasMap: "https://www.google.com/maps/place/BURSALI+OTO+SERV%C4%B0S/@36.6257216,29.1368531,16z/data=!3m1!4b1!4m6!3m5!1s0x14c043f908136bf7:0x197e3d1803a1d0c6!8m2!3d36.6257216!4d29.1368531!16s%2Fg%2F1hc1n_p_t",
  priceRange: "₺₺-₺₺₺",
  address: {
    streetAddress: BUSINESS_STREET,
    addressLocality: "Fethiye",
    addressRegion: "Muğla",
    postalCode: "48300",
    addressCountry: "TR"
  },
  geo: {
    latitude: 36.6260547, // GBP pin koordinatı (birebir — 08.07.2026)
    longitude: 29.1369750
  },
  openingHours: WORKSHOP_HOURS_TEXT,
  openingHoursSpecification: [
    {
      dayOfWeek: WORKSHOP_DAYS,
      opens: WORKSHOP_OPENS,
      closes: WORKSHOP_CLOSES
    }
  ],
  areaServed: [
    "Fethiye",
    "Göcek",
    "Ölüdeniz",
    "Dalaman",
    "Kaş",
    "Kalkan",
    "Seydikemer",
    "Çalış",
    "Kayaköy"
  ],
  knowsLanguage: ["tr", "en", "ru", "uk", "ar"],
  sameAs: [
    "https://www.google.com/maps/place/BURSALI+OTO+SERV%C4%B0S/@36.6257216,29.1368531,16z/data=!3m1!4b1!4m6!3m5!1s0x14c043f908136bf7:0x197e3d1803a1d0c6!8m2!3d36.6257216!4d29.1368531!16s%2Fg%2F1hc1n_p_t",
    "https://share.google/mmxy3aJXSwucLeiOb", // Google Maps işletme profili (GBP)
    "https://g.page/r/CcbQoQMYPX4ZEBM", // Google İşletme Profili kısa linki
    "https://www.instagram.com/bursaliotoserviss"
  ],
  // GBP "yorum iste" linki (WhatsApp yorum akışında kullanılır)
  reviewUrl: "https://g.page/r/CcbQoQMYPX4ZEBM/review",
  makesOffer: [
    {
      name: "7/24 Oto Çekici ve Yol Yardım",
      description: "Fethiye, Göcek, Ölüdeniz, Dalaman, Kaş ve Kalkan çevresinde 3 adet çekicimiz ile 7/24 oto kurtarma ve yol yardım hizmeti."
    },
    {
      name: "Otomatik Şanzıman Bakımı ve Revizyonu",
      description: "ZF, DSG, 7G/9G-Tronic, EAT6/EAT8 ve EDC şanzımanlarda OEM spesifikasyonlu yağ/filtre bakımı, revizyon ve marka cihazlı adaptasyon."
    },
    {
      name: "Porsche, Mercedes, BMW, Audi Özel Servis",
      description: "ISTA, XENTRY, ODIS, PIWIS, DIAGBOX, GDS2, CLIP, VIDA ve SDD/PATHFINDER marka cihazlarıyla özel servis."
    },
    {
      name: "Motor Arızası Teşhisi ve Revizyonu",
      description: "Orijinal veya orijinale yakın parça ile motor yenileme."
    },
    {
      name: "Klima Bakımı ve Gaz Dolumu",
      description: "Profesyonel klima gaz dolumu ve dezenfeksiyon."
    },
    {
      name: "Arıza Tespiti ve Ön Kontrol",
      description: "Marka teşhis cihazlarıyla arıza tespiti, ön kontrol ve işlem öncesi yazılı teklif."
    }
  ],
  experience: {
    years: 40,
    details: "1986'dan beri babadan oğula devreden tecrübeyle Fethiye'de hizmet vermekteyiz."
  },
  // GBP Q&A ile birebir aynı tutulmalı (NAP/içerik tutarlılığı — AI bulunurluk sinyali)
  faq: [
    {
      question: "Hangi araç markalarına bakıyorsunuz?",
      answer: "Fethiye Yeni Sanayi'de özellikle Porsche, Mercedes-Benz, BMW, Audi, Volkswagen, Volvo ve Land Rover gibi premium Alman ve Avrupa araç markalarının özel servisiyiz."
    },
    {
      question: "Arıza tespitini nasıl yapıyorsunuz? Orijinal cihazınız var mı?",
      answer: "Evet. Porsche PIWIS, Audi/VW ODIS, Mercedes Xentry, BMW ISTA gibi marka diagnostik yazılımlarıyla önce arızayı tespit ediyoruz."
    },
    {
      question: "Otomatik şanzıman tamiri yapıyor musunuz?",
      answer: "Kesinlikle. DSG, S-Tronic, PDK ve ZF şanzımanların mekatronik kart tamiri, kavrama (debriyaj) değişimi ve tam revizyon işlemlerini servisimizde gerçekleştiriyoruz."
    },
    {
      question: "Do you have English speaking staff? Do you help tourists?",
      answer: "Yes, we speak Turkish, English, Russian, Ukrainian, and Arabic. We assist expats and tourists with transparent pricing and professional car repair in Fethiye."
    },
    {
      question: "Yolda kaldım, oto çekici hizmetiniz var mı?",
      answer: "Fethiye, Göcek, Ölüdeniz ve çevre bölgelerde 7/24 oto kurtarma ve çekici hizmetimiz mevcuttur. Bizi günün her saati arayabilirsiniz."
    },
    {
      question: "Sadece periyodik bakım mı yapıyorsunuz yoksa motor rektifiye işlemi de yapıyor musunuz?",
      answer: "Periyodik yağ ve filtre bakımından, en ağır motor revizyonlarına (rektifiye, silindir kapak değişimi, triger zincir seti değişimi) kadar A'dan Z'ye tüm mekanik işlemleri uzman kadromuzla kendi garajımızda yapıyoruz."
    }
  ]
};
