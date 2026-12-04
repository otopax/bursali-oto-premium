import { SEO_PRIORITY } from '@/data/seo-oncelik';
import { buildSEOContract } from '@/lib/seo/canonical';

const DISTRICT_LABELS = {
  fethiye: 'Fethiye',
  gocek: 'Göcek',
  oludeniz: 'Ölüdeniz',
  dalaman: 'Dalaman',
  kas: 'Kaş',
  kalkan: 'Kalkan',
  seydikemer: 'Seydikemer',
  ortaca: 'Ortaca',
  koycegiz: 'Köyceğiz',
};

const BRAND_LABELS = {
  bmw: 'BMW',
  mercedes: 'Mercedes-Benz',
  audi: 'Audi',
  porsche: 'Porsche',
  volkswagen: 'Volkswagen',
  'land-rover': 'Land Rover',
  'range-rover': 'Range Rover',
  volvo: 'Volvo',
  mini: 'MINI',
  skoda: 'Škoda',
  seat: 'SEAT',
};

const BRAND_DIAGNOSTICS = {
  bmw: 'BMW ISTA',
  mini: 'ISTA',
  mercedes: 'Mercedes XENTRY',
  porsche: 'Porsche PIWIS',
  audi: 'VAG ODIS',
  volkswagen: 'VAG ODIS',
  skoda: 'VAG ODIS',
  seat: 'VAG ODIS',
  volvo: 'Volvo VIDA',
  'land-rover': 'SDD / PATHFINDER',
  'range-rover': 'SDD / PATHFINDER',
};

function parseRegionSlug(slug) {
  const parts = slug.split('-');
  const districtRaw = (parts[parts.length - 1] || '').toLowerCase();

  let brandRaw = parts[0] || '';
  if (slug.includes('-servisi-')) {
    brandRaw = slug.split('-servisi-')[0];
  } else if (slug.includes('-tamiri-')) {
    brandRaw = slug.split('-tamiri-')[0];
  }
  const brandKey = brandRaw.toLowerCase();

  const brand = BRAND_LABELS[brandKey] || (brandRaw.charAt(0).toUpperCase() + brandRaw.slice(1));
  const district = DISTRICT_LABELS[districtRaw] || (districtRaw.charAt(0).toUpperCase() + districtRaw.slice(1));
  const diagnosticTool = BRAND_DIAGNOSTICS[brandKey] || 'markaya özel diagnostik yazılımları';

  return { brand, district, diagnosticTool };
}

export async function generateMetadata({ params }) {
  const { locale, slug } = await params;
  const { brand, district } = parseRegionSlug(slug);

  const title = `${district} ${brand} Özel Servisi | Bakım & Tamir`;
  const description = `Fethiye ${district} bölgesinde profesyonel ${brand} servisi. Marka diagnostik cihazlarıyla ${brand} marka aracınız için bilgisayarlı arıza tespiti ve onarım; garanti koşulları yazılı belirtilir.`;

  const isTier1 = SEO_PRIORITY.isTier1(slug);

  const seo = buildSEOContract({
    locale,
    path: `/bolge/${slug}`,
    title,
    description,
    noindex: locale !== 'tr' || !isTier1,
  });

  return {
    ...seo,
    keywords: `${district} ${brand} servisi, ${brand} tamircisi ${district}, fethiye oto servis, ${brand} yedek parça`,
  };
}

export default async function ProgrammaticSeoPage({ params }) {
  const { locale, slug } = await params;
  const { brand, district, diagnosticTool } = parseRegionSlug(slug);
  
  // SEO Schema
  const schemaMarkup = {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    "name": `${district} ${brand} Özel Servisi - Bursalı Oto`,
    "description": `${district} bölgesinde marka diagnostik cihazlarıyla profesyonel ${brand} tamir ve bakım hizmetleri.`,
    "telephone": "+905548812021",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": district,
      "addressRegion": "Muğla",
      "addressCountry": "TR"
    },
    "areaServed": [
      { "@type": "City", "name": district },
      { "@type": "City", "name": "Fethiye" }
    ],
    "brand": {
      "@type": "Brand",
      "name": brand
    }
  };

  const serviceLabel = {
    tr: 'Servisi & Tamiri',
    en: 'Specialist Repair',
    ru: 'Спецавтосервис',
    uk: 'Спецавтосервіс',
    ar: 'مركز صيانة',
  };

  return (
    <main style={{ paddingTop: '120px', minHeight: '100vh', background: 'var(--background)' }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaMarkup) }}
      />
      
      {/* Hero Section */}
      <section className="container" style={{ paddingBottom: '3rem', textAlign: 'center' }}>
        <span className="badge" style={{ background: 'rgba(37, 211, 102, 0.2)', color: '#25D366', borderColor: '#25D366', marginBottom: '1rem', display: 'inline-block' }}>
          📍 {district} Bölgesine Özel Hizmet
        </span>
        <h1 style={{ fontSize: '3.5rem', marginBottom: '1.5rem', fontWeight: '900', lineHeight: '1.2' }}>
          {district} <span style={{ color: 'var(--accent-gold)' }}>{brand} {serviceLabel[locale] || serviceLabel.tr}</span>
        </h1>
        <p style={{ fontSize: '1.25rem', color: '#94a3b8', maxWidth: '800px', margin: '0 auto', marginBottom: '3rem' }}>
          Aracınız {district} çevresinde arıza mı yaptı veya bakıma mı ihtiyacı var? Profesyonel ekibimiz ve {brand} marka diagnostik cihazlarımızla yanınızdayız.
        </p>

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <a href="https://wa.me/905548812021?text=Merhaba,%20web%20sitenizden%20ula%C5%9F%C4%B1yorum.%20Acil%20yard%C4%B1ma%20ihtiyac%C4%B1m%20var." className="btn btn-gold" target="_blank" rel="noopener noreferrer" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
            💬 Hemen WhatsApp'tan Fiyat Al
          </a>
          <a href="tel:+905548812021" className="btn btn-outline" style={{ padding: '1rem 2rem', fontSize: '1.1rem', background: 'rgba(255,255,255,0.05)', borderColor: 'rgba(255,255,255,0.2)' }}>
            📞 Acil Çekici Çağır
          </a>
        </div>
      </section>

      {/* Trust & Features */}
      <section className="container" style={{ paddingBottom: '5rem' }}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-panel p-8 text-center border border-white/5 rounded-2xl">
            <div className="text-4xl mb-4">💻</div>
            <h3 className="text-xl font-bold mb-3 text-white">Marka Cihazıyla Arıza Tespiti</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              {brand} marka aracınıza uyumlu teşhis sistemiyle ({diagnosticTool}) önce arızayı tespit ediyor, sonra yazılı teklif sunuyoruz.
            </p>
          </div>
          <div className="glass-panel p-8 text-center border border-white/5 rounded-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-green-600 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">POPÜLER</div>
            <div className="text-4xl mb-4">⚙️</div>
            <h3 className="text-xl font-bold mb-3 text-white">Parça Seçimi</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Aracınızın değerini ve performansını korumak için orijinal veya orijinale yakın, güvenilirliği kanıtlanmış parçalar kullanıyor, hangisini neden önerdiğimizi söylüyoruz.
            </p>
          </div>
          <div className="glass-panel p-8 text-center border border-white/5 rounded-2xl">
            <div className="text-4xl mb-4">🚀</div>
            <h3 className="text-xl font-bold mb-3 text-white">{district} Konumuna Hızlı Erişim</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Bölgenize yakınız! Yolda kaldıysanız 7/24 çekici hizmetimizle aracınızı güvenle garajımıza getiriyor, tatilinizi bölmüyoruz.
            </p>
          </div>
        </div>
      </section>

      {/* Call to Action Bar */}
      <section style={{ background: 'linear-gradient(90deg, #18181b 0%, #27272a 100%)', padding: '4rem 0', borderTop: '1px solid rgba(255,255,255,0.1)', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
        <div className="container flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-bold text-white mb-2">{brand} Aracınız İçin Ne Gerekiyor?</h2>
            <p className="text-gray-400">Motor revizyonu, otomatik şanzıman, periyodik bakım veya detaylı arıza analizi...</p>
          </div>
          <a href="https://wa.me/905548812021" target="_blank" rel="noopener noreferrer" className="bg-green-500 hover:bg-green-600 text-black font-bold py-3 px-8 rounded-full transition-transform hover:scale-105 shadow-[0_0_20px_rgba(34,197,94,0.4)] whitespace-nowrap">
            Ustaya Sor (WhatsApp)
          </a>
        </div>
      </section>
      
      <div className="h-20"></div>
    </main>
  );
}
