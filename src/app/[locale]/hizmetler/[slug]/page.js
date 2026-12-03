import { getTranslations } from 'next-intl/server';
import { buildSEOContract } from '@/lib/seo/canonical';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.bursaliotoservis.com';

export async function generateMetadata({ params }) {
  const { locale, slug } = await params;
  const t = await getTranslations({ locale, namespace: 'SEO' });

  return buildSEOContract({
    locale,
    path: `/hizmetler/${slug}`,
    title: t('transmissionTitle'),
    description: t('transmissionDesc'),
  });
}

export default async function ServiceSeoPage({ params }) {
  const { locale, slug } = await params;
  const t = await getTranslations({ locale, namespace: 'SEO' });

  // Generate LocalBusiness JSON-LD for transmission repair
  const schemaMarkup = {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    "name": `Bursalı Oto Servis - Automatic Transmission Specialist`,
    "image": `${SITE_URL}/bg.webp`,
    "url": `${SITE_URL}/${locale}/hizmetler/${slug}`,
    "telephone": "+90-554-881-20-21",
    "priceRange": "$$$",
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
        "name": "Automatic Transmission Repair & Rebuild"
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
        <h1 style={{ fontSize: '3rem', fontWeight: '800', marginBottom: '1.5rem', background: 'linear-gradient(45deg, #d4af37, #fef08a)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          {t('transmissionTitle')}
        </h1>
        <p style={{ fontSize: '1.2rem', color: '#cbd5e1', maxWidth: '800px', lineHeight: '1.8' }}>
          {t('transmissionDesc')}
        </p>
        
        <div style={{ marginTop: '3rem', padding: '2rem', background: 'rgba(255, 255, 255, 0.03)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.08)' }}>
          <h2 style={{ fontSize: '1.8rem', color: 'var(--accent-gold)', marginBottom: '1rem' }}>
            Şanzıman Revizyon Sürecimiz
          </h2>
          <ul style={{ color: '#e2e8f0', display: 'grid', gap: '1rem', paddingLeft: '1.2rem' }}>
            <li>Bilgisayarlı Şanzıman Beyni (TCM) Testi</li>
            <li>Orijinal Vana Gövdesi (Valve Body) Onarımı</li>
            <li>Tork Konvertör Revizyonu ve Balans Ayarı</li>
            <li>Montaj ve Uzun Yol Testi</li>
          </ul>
        </div>
      </section>
    </main>
  );
}
