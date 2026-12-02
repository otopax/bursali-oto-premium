import { container } from '@/application/di/container';
import Link from 'next/link';
import { buildSEOContract } from '@/lib/seo/canonical';
import { arizaUrl } from '@/lib/urls';

export async function generateMetadata({ params }) {
  const { brand, locale } = await params;
  const brandName = brand.toUpperCase();

  const titles = {
    tr: `${brandName} Özel Servisi & Tamir | Bursalı Oto Servis Fethiye`,
    en: `Fethiye ${brandName} Specialist Repair & Maintenance | Bursali Auto`,
    ru: `Автосервис ${brandName} в Фетхие | Bursali Auto Repair`,
    uk: `Автосервіс ${brandName} у Фетхіє | Bursali Auto Repair`,
    ar: `مركز صيانة ${brandName} المتخصص في فتحية | Bursali Auto`,
  };

  const descriptions = {
    tr: `Fethiye'de ${brandName} marka aracınız için bilgisayarlı arıza tespiti, motor/şanzıman bakımı ve yazılı garanti koşullarıyla onarım.`,
    en: `Specialized ${brandName} auto repair in Fethiye using brand diagnostic tools. Warranty terms provided in writing.`,
    ru: `Профессиональный ремонт ${brandName} в Фетхие с диагностикой на оборудовании бренда. Условия гарантии выдаются письменно.`,
    uk: `Професійний ремонт ${brandName} у Фетхіє з діагностикою на обладнанні бренду. Умови гарантії надаються письмово.`,
    ar: `خدمة صيانة وإصلاح سيارات ${brandName} في فتحية بأجهزة التشخيص الخاصة بالعلامة مع شروط ضمان مكتوبة.`,
  };

  return buildSEOContract({
    locale,
    path: `/marka/${brand}`,
    title: titles[locale] || titles.tr,
    description: descriptions[locale] || descriptions.tr,
  });
}

export default async function BrandHubPage({ params }) {
  const { locale, brand } = await params;
  const allFaults = await container.getSortedPostsUseCase.execute(locale, 'faults');
  
  // Filter by brand (slugified)
  const brandFaults = allFaults.filter(fault => {
    const fBrandSlug = (fault.brand || '').toLowerCase().replace(/[^a-z0-9]+/g, '-');
    return fBrandSlug === brand;
  });

  const h1Titles = {
    tr: `${brand.replace('-', ' ')} Arıza Çözümleri Merkezi`,
    en: `${brand.replace('-', ' ')} Fault Solutions Center`,
    ru: `${brand.replace('-', ' ')} — Центр Диагностики и Устранения Неисправностей`,
    uk: `${brand.replace('-', ' ')} — Центр Діагностики та Усунення Несправностей`,
    ar: `${brand.replace('-', ' ')} — مركز تشخيص وإصلاح الأعطال`,
  };

  return (
    <main style={{ minHeight: '100vh', paddingTop: '100px', paddingBottom: '4rem', background: '#09090b' }}>
      <div className="container mx-auto px-4 max-w-6xl">
        <h1 className="text-4xl font-bold mb-4 text-center text-white capitalize">{h1Titles[locale] || h1Titles.tr}</h1>
        <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto">
          {brand.replace('-', ' ').toUpperCase()} marka araçların en sık karşılaşılan kronik arızalarını, kök nedenlerini ve servisimizde uyguladığımız kalıcı çözümleri inceleyin.
        </p>

        {brandFaults.length === 0 ? (
          <p className="text-center text-gray-500">Bu markaya ait arıza çözümü bulunamadı.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {brandFaults.map((fault) => (
              <Link 
                key={fault.id} 
                href={arizaUrl(locale, fault)}
                className="group block p-6 bg-[#1a1a1a] rounded-2xl border border-[rgba(255,255,255,0.05)] hover:border-[var(--accent-gold)] transition-all duration-300 relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[var(--accent-gold)]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative z-10">
                  <span className="inline-block px-3 py-1 bg-white/5 text-xs font-semibold text-[var(--accent-gold)] rounded-full mb-4">
                    {fault.brand}
                  </span>
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[var(--accent-gold)] transition-colors">
                    {fault.title}
                  </h3>
                  <p className="text-sm text-gray-400 font-medium">
                    Modeller: {fault.model}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
