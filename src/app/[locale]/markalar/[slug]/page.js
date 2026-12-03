import { getTranslations } from 'next-intl/server';
import Head from 'next/head';
import { buildSEOContract } from '@/lib/seo/canonical';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.bursaliotoservis.com';

export async function generateMetadata({ params }) {
  const { locale, slug } = await params;
  const t = await getTranslations({ locale, namespace: 'SEO' });

  // Example slug: 'bmw-servisi-fethiye' -> extract 'bmw'
  const brandMatch = slug.match(/^([a-z0-9\-]+)-servis/i);
  const rawBrand = brandMatch ? brandMatch[1] : slug;

  // Format brand name beautifully (e.g. land-rover -> Land Rover)
  const formattedBrand = rawBrand.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');

  return buildSEOContract({
    locale,
    path: `/markalar/${slug}`,
    title: t('brandServiceTitle', { brand: formattedBrand }),
    description: t('brandServiceDesc', { brand: formattedBrand }),
  });
}

export default async function BrandSeoPage({ params }) {
  const { locale, slug } = await params;
  const t = await getTranslations({ locale, namespace: 'SEO' });
  
  const brandMatch = slug.match(/^([a-z0-9\-]+)-servis/i);
  const rawBrand = brandMatch ? brandMatch[1] : slug;
  const formattedBrand = rawBrand.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');

  // Generate LocalBusiness JSON-LD
  const schemaMarkup = {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    "name": `Bursalı Oto Servis - ${formattedBrand} Specialist`,
    "image": `${SITE_URL}/bg.webp`,
    "url": `${SITE_URL}/${locale}/markalar/${slug}`,
    "telephone": "+90-554-881-20-21",
    "priceRange": "$$",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Taşyaka Mahallesi, Yeni Sanayi Sitesi, 264. Sokak, No: 1/2",
      "addressLocality": "Fethiye",
      "addressRegion": "Muğla",
      "postalCode": "48300",
      "addressCountry": "TR"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 36.6257216,
      "longitude": 29.1368531
    },
    "makesOffer": {
      "@type": "Offer",
      "itemOffered": {
        "@type": "Service",
        "name": `${formattedBrand} Repair & Maintenance`
      }
    }
  };

  return (
    <main style={{ minHeight: '100vh', paddingTop: '100px', backgroundColor: 'var(--bg-dark)' }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaMarkup) }}
      />
      
      <section className="container">
        <h1 style={{ fontSize: '3rem', fontWeight: '800', marginBottom: '1.5rem', background: 'linear-gradient(45deg, #fff, #94a3b8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          {t('brandServiceTitle', { brand: formattedBrand })}
        </h1>
        <p style={{ fontSize: '1.2rem', color: '#cbd5e1', maxWidth: '800px', lineHeight: '1.8' }}>
          {t('brandServiceDesc', { brand: formattedBrand })}
        </p>
        
        <div style={{ marginTop: '3rem', padding: '2rem', background: 'rgba(255, 255, 255, 0.03)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.08)' }}>
          <h2 style={{ fontSize: '1.8rem', color: 'var(--accent-gold)', marginBottom: '1rem' }}>
            Neden Bursalı Oto Servis?
          </h2>
          <ul style={{ color: '#e2e8f0', display: 'grid', gap: '1rem', paddingLeft: '1.2rem' }}>
            <li>{['bmw', 'mini'].includes(rawBrand) ? 'BMW ISTA yazılımı ve ICOM arayüzü ile arıza tespiti' :
                 ['mercedes', 'mercedes-benz'].includes(rawBrand) ? 'Mercedes XENTRY (Star Diagnosis) ile arıza tespiti' :
                 ['volkswagen', 'audi', 'seat', 'skoda', 'vag'].includes(rawBrand) ? 'VAG grubu ODIS ile arıza tespiti' :
                 ['ford'].includes(rawBrand) ? 'IDS ve VCM cihazları ile arıza tespiti' :
                 ['opel', 'chevrolet'].includes(rawBrand) ? 'Opel GDS2 (MDI arayüzü) ile arıza tespiti' :
                 ['renault', 'dacia'].includes(rawBrand) ? 'Renault CLIP (Can Clip) ile arıza tespiti' :
                 ['peugeot', 'citroen'].includes(rawBrand) ? 'Diagbox / Lexia cihazı ile arıza tespiti' :
                 ['fiat', 'alfa-romeo'].includes(rawBrand) ? 'Fiat grubu Examiner ile arıza tespiti' :
                 ['toyota', 'lexus'].includes(rawBrand) ? 'Techstream cihazı ile arıza tespiti' :
                 ['honda'].includes(rawBrand) ? 'Honda i-HDS (HIM arayüzü) ile arıza tespiti' :
                 ['hyundai', 'kia'].includes(rawBrand) ? 'GDS cihazı ile arıza tespiti' :
                 ['volvo'].includes(rawBrand) ? 'Volvo VIDA ile arıza tespiti' :
                 'Marka cihazları ile bilgisayarlı arıza tespiti'}
            </li>
            <li>Orijinal veya orijinale yakın, güvenilirliği kanıtlanmış parça seçeneği</li>
            <li>Şanzıman ve Motor revizyonunda uzman ekip</li>
            <li>İngilizce, Rusça, Ukraynaca ve Arapça hizmet</li>
          </ul>
        </div>
      </section>
    </main>
  );
}
