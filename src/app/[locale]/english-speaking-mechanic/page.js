import { buildSEOContract, SITE_URL } from '@/lib/seo/canonical';
import PremiumWorkshopMatrix from '@/components/PremiumWorkshopMatrix';

export async function generateMetadata({ params }) {
  const { locale } = await params;

  const titles = {
    tr: 'İngilizce Konuşan Oto Tamir Servisi Fethiye | Bursalı Oto',
    en: 'English Speaking Auto Mechanic in Fethiye | Bursali Auto Repair',
    ru: 'Англоговорящий автомеханик в Фетхие | Bursali Auto Repair',
    uk: 'Англомовний автомеханік у Фетхіє | Bursali Auto Repair',
    ar: 'ميكانيكي يتحدث الإنجليزية في فتحية | Bursali Auto Repair',
  };

  const descriptions = {
    tr: 'Fethiye bölgesinde yabancı misafirlerimiz ve turistler için İngilizce konuşan ekibimizle oto servis.',
    en: 'Looking for an English-speaking auto mechanic in Fethiye? Independent car repair, 24/7 towing, and written quotes before work starts for tourists & expats.',
    ru: 'Англоговорящий автомеханик в Фетхие. Независимый автосервис для туристов и экспатов с письменной сметой до начала работ.',
    uk: 'Англомовний автомеханік у Фетхіє. Незалежний автосервіс для туристів та експатів із письмовим кошторисом до початку робіт.',
    ar: 'ميكانيكي سيارات يتحدث الإنجليزية في فتحية. خدمة صيانة مستقلة مع سحب 24/7 وعرض سعر مكتوب قبل العمل.',
  };

  return buildSEOContract({
    locale,
    path: '/english-speaking-mechanic',
    title: titles[locale] || titles.tr,
    description: descriptions[locale] || descriptions.tr,
  });
}

export default async function EnglishSpeakingMechanicPage({ params }) {
  const { locale } = await params;

  const h1Titles = {
    tr: 'Fethiye İngilizce Konuşan Oto Tamircisi',
    en: 'English Speaking Auto Mechanic in Fethiye',
    ru: 'Англоговорящий Автомеханик в Фетхие',
    uk: 'Англомовний Автомеханік у Фетхіє',
    ar: 'ميكانيكي سيارات يتحدث الإنجليزية في فتحية',
  };

  return (
    <main style={{ paddingTop: '100px', minHeight: '100vh' }}>
      <div className="container">
        <div className="glass-panel" style={{ padding: '3rem', marginBottom: '3rem' }}>
          <h1 style={{ color: 'var(--gold)', marginBottom: '1.5rem', fontSize: '2.5rem' }}>{h1Titles[locale] || h1Titles.tr}</h1>
          
          <div className="answer-first-block" style={{ backgroundColor: 'rgba(255, 215, 0, 0.05)', padding: '1.5rem', borderRadius: '8px', borderLeft: '4px solid var(--gold)', marginBottom: '2rem' }}>
            <p style={{ fontSize: '1.2rem', lineHeight: '1.6', margin: 0 }}>
              <strong>Yes - Bursalı Oto Servis is an English-speaking car mechanic in Fethiye.</strong> We offer independent specialist repair, brand diagnostics, and 24/7 towing services for expats and tourists with transparent upfront written quotes before any work starts. Call or WhatsApp us at +90 554 881 20 21 for immediate assistance.
            </p>
          </div>

          <p style={{ fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '2rem' }}>
            Are you an expat or tourist in Fethiye facing car troubles? Do not let the language barrier add to your stress. <strong>Bursalı Oto Servis</strong> provides reliable, specialist auto repair services with staff who communicate in <strong>Turkish, English, Russian, Ukrainian, and Arabic</strong>.
          </p>

          <h2 style={{ marginBottom: '1rem', color: 'var(--text-light)' }}>Our Services for Foreigners</h2>
          <ul style={{ listStyleType: 'disc', marginLeft: '2rem', fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '2rem' }}>
            <li><strong>24/7 Towing & Roadside Assistance:</strong> Stranded? Send us your location via WhatsApp and one of our 3 own recovery trucks will pick your car up across Fethiye and surrounding areas.</li>
            <li><strong>Transparent Upfront Quotes:</strong> We diagnose with brand tools first, explain OEM-grade part options, and provide a clear written quote before starting any work.</li>
            <li><strong>European & Luxury Car Specialists:</strong> We focus on BMW, Mercedes-Benz, Audi, Porsche, Volkswagen, Land Rover, Volvo, SEAT, Škoda, Opel, Peugeot, Citroën, and Renault.</li>
            <li><strong>Brand Diagnostic Systems:</strong> We work with BMW ISTA, Mercedes XENTRY, VAG ODIS, Porsche PIWIS, DIAGBOX, GDS2, CLIP, VIDA, and SDD/PATHFINDER.</li>
          </ul>

          <h2 style={{ marginBottom: '1.5rem', color: 'var(--gold)', marginTop: '2rem' }}>Frequently Asked Questions</h2>
          <div className="faq-section" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '3rem' }}>
            <div>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Do you have mechanics who speak English in Fethiye?</h3>
              <p style={{ color: 'var(--text-muted)' }}>Yes, our team at Bursalı Oto Servis assists tourists and expats in Turkish, English, Russian, Ukrainian, and Arabic.</p>
            </div>
            <div>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>How fast can your tow truck arrive?</h3>
              <p style={{ color: 'var(--text-muted)' }}>Once we receive your location pin on WhatsApp, our 3-truck recovery fleet dispatches the nearest available truck 24/7 across Fethiye, Göcek, Ölüdeniz, Dalaman, Kaş, and Kalkan.</p>
            </div>
            <div>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Can you repair Porsche, BMW, or Mercedes vehicles?</h3>
              <p style={{ color: 'var(--text-muted)' }}>Yes. Founded in 1986 as a father-to-son independent workshop, we use BMW ISTA, Mercedes XENTRY, Porsche PIWIS, and VAG ODIS alongside OEM-spec parts.</p>
            </div>
          </div>

          <PremiumWorkshopMatrix locale={locale} />

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '2rem' }}>
            <a href="https://wa.me/905548812021?text=Hello,%20I%20need%20help%20with%20my%20car." target="_blank" rel="noopener noreferrer" className="btn btn-gold">WhatsApp Us Now (We Speak English)</a>
            <a href="tel:+905548812021" className="btn btn-primary">Call: +90 554 881 20 21</a>
            <a href={`/${locale}`} className="btn btn-gold" style={{ background: 'transparent', border: '1px solid var(--glass-border)' }}>Return Home</a>
          </div>
        </div>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "Service",
              "name": "English Speaking Auto Mechanic in Fethiye",
              "description": "English speaking independent auto specialist in Fethiye. 24/7 towing and written-quote car repair for tourists and expats.",
              "serviceType": "Multilingual European Car Repair and Diagnostics",
              "areaServed": ["Fethiye", "Göcek", "Ölüdeniz", "Dalaman", "Kaş", "Kalkan", "Seydikemer"],
              "provider": {
                "@type": "AutoRepair",
                "name": "Bursalı Oto Servis",
                "url": SITE_URL,
                "telephone": "+905548812021"
              }
            },
            {
              "@context": "https://schema.org",
              "@type": "FAQPage",
              "mainEntity": [
                {
                  "@type": "Question",
                  "name": "Do you have mechanics who speak English in Fethiye?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes, our team at Bursalı Oto Servis assists tourists and expats in Turkish, English, Russian, Ukrainian, and Arabic."
                  }
                },
                {
                  "@type": "Question",
                  "name": "How fast can your tow truck arrive?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Once we receive your location pin on WhatsApp, our 3-truck recovery fleet dispatches the nearest available truck 24/7 across Fethiye, Göcek, Ölüdeniz, Dalaman, Kaş, and Kalkan."
                  }
                },
                {
                  "@type": "Question",
                  "name": "Can you repair Porsche, BMW, or Mercedes vehicles?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes. Founded in 1986 as a father-to-son independent workshop, we use BMW ISTA, Mercedes XENTRY, Porsche PIWIS, and VAG ODIS alongside OEM-spec parts."
                  }
                }
              ]
            }
          ])
        }}
      />
    </main>
  );
}
