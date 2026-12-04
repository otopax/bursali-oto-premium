import Image from 'next/image';

const MATRIX_COPY = {
  tr: {
    tableHeading: 'Premium Marka, Teşhis Cihazı ve Hizmet Kapsamı',
    colBrand: 'Marka Grubu',
    colTool: 'Marka Teşhis Sistemi',
    colScope: 'Şanzıman ve Mekanik Kapsam',
    rows: [
      ['BMW / MINI', 'BMW ISTA', 'ZF 6HP/8HP, Aisin, 7DCT300; N/B motor, Vanos, Valvetronic, F/G kasa elektronik'],
      ['Mercedes-Benz', 'Mercedes XENTRY', '722.9 7G-Tronic, 725.0 9G-Tronic, 7G/8G-DCT; Airmatic, OM/M motor, DPF/AdBlue'],
      ['Porsche', 'Porsche PIWIS', 'PDK / Tiptronic arıza teşhisi ve bakımı, havalı süspansiyon, mekanik servis'],
      ['Audi / VW / SEAT / Škoda', 'VAG ODIS', 'DSG DQ200/DQ250/DQ381/DQ500, S-Tronic DL501/DL382, TSI/TFSI/TDI bakım'],
      ['Land Rover / Range Rover', 'SDD / PATHFINDER', 'ZF 8HP/9HP bakımı, havalı süspansiyon, motor ve elektronik arıza teşhisi'],
      ['Volvo', 'Volvo VIDA', 'Aisin otomatik şanzıman bakımı, periyodik bakım ve elektronik teşhis'],
      ['Opel / Peugeot / Citroën / Renault', 'GDS2 / DIAGBOX / CLIP', 'EAT6/EAT8, EDC otomatik şanzıman, periyodik ve mekanik onarım'],
    ],
    photosHeading: 'Fethiye Atölyemizden Gerçek Kareler',
    photoAlt: 'Bursalı Oto Servis Fethiye atölye ve servis alanı',
    factsHeading: 'Servis Bilgileri (1986\'dan Beri Bağımsız Özel Servis)',
    facts: [
      'Adres: Taşyaka Mah., Yeni Sanayi Sitesi, 264. Sokak No:1/2, Fethiye / Muğla',
      'Çalışma Saatleri: Pazartesi–Cumartesi 08:30–19:30 (7/24 3 adet çekici)',
      'Süreç: Önce marka cihazıyla teşhis, ardından yazılı teklif ve müşteri onayı',
      'İletişim & WhatsApp: +90 554 881 20 21 (TR / EN / RU / UK / AR)',
    ],
  },
  en: {
    tableHeading: 'Premium Marques, Diagnostic Systems & Service Coverage',
    colBrand: 'Brand Group',
    colTool: 'Brand Diagnostic System',
    colScope: 'Transmission & Mechanical Scope',
    rows: [
      ['BMW / MINI', 'BMW ISTA', 'ZF 6HP/8HP, Aisin, 7DCT300; N/B engines, Vanos, Valvetronic, F/G electronics'],
      ['Mercedes-Benz', 'Mercedes XENTRY', '722.9 7G-Tronic, 725.0 9G-Tronic, 7G/8G-DCT; Airmatic, OM/M engines, DPF/AdBlue'],
      ['Porsche', 'Porsche PIWIS', 'PDK / Tiptronic diagnostics & servicing, air suspension, mechanical repairs'],
      ['Audi / VW / SEAT / Škoda', 'VAG ODIS', 'DSG DQ200/DQ250/DQ381/DQ500, S-Tronic DL501/DL382, TSI/TFSI/TDI care'],
      ['Land Rover / Range Rover', 'SDD / PATHFINDER', 'ZF 8HP/9HP servicing, air suspension, engine & module diagnostics'],
      ['Volvo', 'Volvo VIDA', 'Aisin automatic transmission care, scheduled maintenance & diagnostics'],
      ['Opel / Peugeot / Citroën / Renault', 'GDS2 / DIAGBOX / CLIP', 'EAT6/EAT8, EDC automatic transmissions, routine & mechanical repairs'],
    ],
    photosHeading: 'Inside Our Fethiye Workshop',
    photoAlt: 'Bursalı Oto Servis Fethiye independent workshop bay',
    factsHeading: 'Workshop Facts (Independent Family Specialist Since 1986)',
    facts: [
      'Address: Taşyaka Mah., Yeni Sanayi Sitesi, 264. Street No:1/2, Fethiye / Muğla',
      'Hours: Monday–Saturday 08:30–19:30 (24/7 recovery fleet of 3 tow trucks)',
      'Workflow: Brand diagnostic inspection first, written quote before work begins',
      'Phone & WhatsApp: +90 554 881 20 21 (TR / EN / RU / UK / AR)',
    ],
  },
  ru: {
    tableHeading: 'Марки премиум-класса, марочная диагностика и услуги',
    colBrand: 'Марка',
    colTool: 'Диагностический комплекс',
    colScope: 'АКПП и механический ремонт',
    rows: [
      ['BMW / MINI', 'BMW ISTA', 'ZF 6HP/8HP, Aisin, 7DCT300; двигатели N/B, Vanos, Valvetronic, электроника F/G'],
      ['Mercedes-Benz', 'Mercedes XENTRY', '722.9 7G-Tronic, 725.0 9G-Tronic, 7G/8G-DCT; Airmatic, двигатели OM/M, DPF/AdBlue'],
      ['Porsche', 'Porsche PIWIS', 'Диагностика и обслуживание PDK / Tiptronic, пневмоподвеска, механика'],
      ['Audi / VW / SEAT / Škoda', 'VAG ODIS', 'DSG DQ200/DQ250/DQ381/DQ500, S-Tronic DL501/DL382, TSI/TFSI/TDI'],
      ['Land Rover / Range Rover', 'SDD / PATHFINDER', 'АКПП ZF 8HP/9HP, пневмоподвеска, диагностика двигателя и электроники'],
      ['Volvo', 'Volvo VIDA', 'Обслуживание АКПП Aisin, плановое ТО и электронная диагностика'],
      ['Opel / Peugeot / Citroën / Renault', 'GDS2 / DIAGBOX / CLIP', 'АКПП EAT6/EAT8, EDC, плановое ТО и механический ремонт'],
    ],
    photosHeading: 'Фотографии нашей мастерской в Фетхие',
    photoAlt: 'Автосервис Bursalı Oto Servis в Фетхие',
    factsHeading: 'О сервисе (независимая семейная мастерская с 1986 года)',
    facts: [
      'Адрес: Taşyaka Mah., Yeni Sanayi Sitesi, 264. Sokak No:1/2, Фетхие / Мугла',
      'Часы работы: Пн–Сб 08:30–19:30 (эвакуатор 24/7 — 3 собственные машины)',
      'Порядок работ: сначала диагностика марочным сканером, затем письменная смета',
      'Телефон и WhatsApp: +90 554 881 20 21 (TR / EN / RU / UK / AR)',
    ],
  },
  uk: {
    tableHeading: 'Преміальні марки, марочна діагностика та послуги',
    colBrand: 'Марка',
    colTool: 'Діагностична система',
    colScope: 'АКПП та механічний ремонт',
    rows: [
      ['BMW / MINI', 'BMW ISTA', 'ZF 6HP/8HP, Aisin, 7DCT300; двигуни N/B, Vanos, Valvetronic, електроніка F/G'],
      ['Mercedes-Benz', 'Mercedes XENTRY', '722.9 7G-Tronic, 725.0 9G-Tronic, 7G/8G-DCT; Airmatic, двигуни OM/M, DPF/AdBlue'],
      ['Porsche', 'Porsche PIWIS', 'Діагностика й обслуговування PDK / Tiptronic, пневмопідвіска, механіка'],
      ['Audi / VW / SEAT / Škoda', 'VAG ODIS', 'DSG DQ200/DQ250/DQ381/DQ500, S-Tronic DL501/DL382, TSI/TFSI/TDI'],
      ['Land Rover / Range Rover', 'SDD / PATHFINDER', 'АКПП ZF 8HP/9HP, пневмопідвіска, діагностика двигуна та електроніки'],
      ['Volvo', 'Volvo VIDA', 'Обслуговування АКПП Aisin, планове ТО та електронна діагностика'],
      ['Opel / Peugeot / Citroën / Renault', 'GDS2 / DIAGBOX / CLIP', 'АКПП EAT6/EAT8, EDC, планове ТО та механічний ремонт'],
    ],
    photosHeading: 'Фото нашої майстерні у Фетхіє',
    photoAlt: 'Автосервіс Bursalı Oto Servis у Фетхіє',
    factsHeading: 'Про сервіс (незалежна сімейна майстерня з 1986 року)',
    facts: [
      'Адреса: Taşyaka Mah., Yeni Sanayi Sitesi, 264. Sokak No:1/2, Фетхіє / Мугла',
      'Години роботи: Пн–Сб 08:30–19:30 (евакуатор 24/7 — 3 власні машини)',
      'Порядок робіт: спочатку діагностика марочним сканером, потім письмовий кошторис',
      'Телефон і WhatsApp: +90 554 881 20 21 (TR / EN / RU / UK / AR)',
    ],
  },
  ar: {
    tableHeading: 'العلامات الفاخرة وأجهزة الفحص ونطاق الخدمة',
    colBrand: 'العلامة',
    colTool: 'جهاز الفحص المخصص',
    colScope: 'ناقل الحركة والصيانة الميكانيكية',
    rows: [
      ['BMW / MINI', 'BMW ISTA', 'ZF 6HP/8HP و Aisin و 7DCT300؛ محركات N/B و Vanos و Valvetronic'],
      ['Mercedes-Benz', 'Mercedes XENTRY', '7G-Tronic و 9G-Tronic و 7G/8G-DCT؛ نظام Airmatic ومحركات OM/M و DPF/AdBlue'],
      ['Porsche', 'Porsche PIWIS', 'فحص وصيانة PDK و Tiptronic والتعليق الهوائي والصيانة الميكانيكية'],
      ['Audi / VW / SEAT / Škoda', 'VAG ODIS', 'DSG DQ200/DQ250/DQ381/DQ500 و S-Tronic DL501/DL382 و TSI/TFSI/TDI'],
      ['Land Rover / Range Rover', 'SDD / PATHFINDER', 'صيانة ZF 8HP/9HP والتعليق الهوائي وفحص المحرك والإلكترونيات'],
      ['Volvo', 'Volvo VIDA', 'صيانة ناقل Aisin الأوتوماتيكي والصيانة الدورية والفحص الإلكتروني'],
      ['Opel / Peugeot / Citroën / Renault', 'GDS2 / DIAGBOX / CLIP', 'نواقل EAT6/EAT8 و EDC والصيانة الدورية والميكانيكية'],
    ],
    photosHeading: 'صور حقيقية من ورشتنا في فتحية',
    photoAlt: 'ورشة Bursalı Oto Servis في فتحية',
    factsHeading: 'معلومات الورشة (ورشة عائلية مستقلة منذ 1986)',
    facts: [
      'العنوان: Taşyaka Mah., Yeni Sanayi Sitesi, 264. Sokak No:1/2، فتحية / موغلا',
      'ساعات العمل: الإثنين–السبت 08:30–19:30 (خدمة سحب 24/7 عبر 3 شاحنات)',
      'آلية العمل: فحص بالجهاز المخصص أولاً ثم عرض سعر مكتوب قبل بدء العمل',
      'الهاتف وواتساب: +90 554 881 20 21 (TR / EN / RU / UK / AR)',
    ],
  },
};

const PHOTOS = [
  '/gallery/bursali-oto-servis-fethiye-01.jpeg',
  '/gallery/bursali-oto-servis-fethiye-02.jpeg',
  '/gallery/bursali-oto-servis-fethiye-03.jpeg',
];

export default function PremiumWorkshopMatrix({ locale = 'tr', showTable = true }) {
  const c = MATRIX_COPY[locale] || MATRIX_COPY.en;

  return (
    <section style={{ marginTop: '2.5rem', marginBottom: '2.5rem' }}>
      {showTable && (
        <div style={{ marginBottom: '2.5rem' }}>
          <h2 style={{ marginBottom: '1rem', color: 'var(--text-light)' }}>{c.tableHeading}</h2>
          <div style={{ overflowX: 'auto', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.98rem', textAlign: 'start' }}>
              <thead>
                <tr style={{ background: 'rgba(212, 175, 55, 0.12)', color: 'var(--gold)' }}>
                  <th style={{ padding: '0.9rem 1rem', borderBottom: '1px solid rgba(255,255,255,0.1)', textAlign: 'start' }}>{c.colBrand}</th>
                  <th style={{ padding: '0.9rem 1rem', borderBottom: '1px solid rgba(255,255,255,0.1)', textAlign: 'start' }}>{c.colTool}</th>
                  <th style={{ padding: '0.9rem 1rem', borderBottom: '1px solid rgba(255,255,255,0.1)', textAlign: 'start' }}>{c.colScope}</th>
                </tr>
              </thead>
              <tbody>
                {c.rows.map(([brand, tool, scope], idx) => (
                  <tr key={idx} style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                    <td style={{ padding: '0.85rem 1rem', fontWeight: 600, color: '#fff', whiteSpace: 'nowrap' }}>{brand}</td>
                    <td style={{ padding: '0.85rem 1rem', color: 'var(--gold)', fontWeight: 600, whiteSpace: 'nowrap' }}>{tool}</td>
                    <td style={{ padding: '0.85rem 1rem', color: '#cbd5e1', lineHeight: 1.5 }}>{scope}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <div style={{ marginBottom: '2rem' }}>
        <h2 style={{ marginBottom: '1rem', color: 'var(--text-light)' }}>{c.photosHeading}</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
          {PHOTOS.map((src, idx) => (
            <div
              key={src}
              style={{
                position: 'relative',
                aspectRatio: '16 / 10',
                borderRadius: '12px',
                overflow: 'hidden',
                border: '1px solid rgba(255,255,255,0.1)',
                background: '#18181b',
              }}
            >
              <Image
                src={src}
                alt={`${c.photoAlt} ${idx + 1}`}
                title={`${c.photoAlt} ${idx + 1}`}
                fill
                quality={75}
                loading="lazy"
                sizes="(max-width: 768px) 100vw, 33vw"
                style={{ objectFit: 'cover' }}
              />
            </div>
          ))}
        </div>
      </div>

      <div style={{ padding: '1.25rem 1.5rem', borderRadius: '12px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}>
        <h3 style={{ color: 'var(--gold)', fontSize: '1.1rem', marginBottom: '0.75rem' }}>{c.factsHeading}</h3>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '0.45rem', color: '#cbd5e1', fontSize: '0.98rem' }}>
          {c.facts.map((fact, idx) => (
            <li key={idx}>{fact}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
