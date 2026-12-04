// KVKK Aydınlatma Metni (R3).
// NOT: Bu metin bir TASLAKTIR. Yayına almadan önce [KÖŞELİ] alanları doldurulmalı
// ve bir avukat tarafından gözden geçirilmelidir.

import { buildSEOContract } from '@/lib/seo/canonical';

export async function generateMetadata({ params }) {
  const { locale } = await params;
  return buildSEOContract({
    locale,
    path: '/kvkk',
    title: 'KVKK Aydınlatma Metni | Bursalı Oto Servis',
    description: '6698 sayılı KVKK kapsamında kişisel verilerin işlenmesine ilişkin aydınlatma metni.',
  });
}

export default async function KvkkPage({ params }) {
  const { locale } = await params;

  const h1Titles = {
    tr: 'KVKK Aydınlatma Metni',
    en: 'KVKK Disclosure Text',
    ru: 'Текст уведомления KVKK',
    uk: 'Текст повідомлення KVKK',
    ar: 'نص الإفصاح KVKK',
  };

  return (
    <main className="container" style={{ maxWidth: '820px', padding: '2.5rem 1.25rem', lineHeight: 1.7 }}>
      <h1 style={{ marginBottom: '1rem' }}>{h1Titles[locale] || h1Titles.tr}</h1>
      <p style={{ opacity: 0.7, fontSize: '0.9rem' }}>6698 sayılı Kişisel Verilerin Korunması Kanunu uyarınca</p>

      <h2>1. Veri Sorumlusunun Kimliği</h2>
      <p>
        Bursalı Oto Servis (Taşyaka Mahallesi, Yeni Sanayi Sitesi, 264. Sokak, No: 1/2, 48300 Fethiye / Muğla), veri sorumlusu
        sıfatıyla kişisel verilerinizi aşağıda açıklanan çerçevede işler.
        İletişim: +90 554 881 20 21 · +90 252 614 15 86.
      </p>

      <h2>2. İşlenen Kişisel Veriler</h2>
      <p>
        Kimlik ve iletişim verileri (ad-soyad, telefon, e-posta), araç ve ön kabul bilgileri
        (plaka, marka/model, WhatsApp üzerinden ön teklif amacıyla paylaşılan araç şasi numarası (VIN) ve ruhsat görselleri), hizmet ve finansal veriler (iş emri, servis geçmişi,
        fatura) ve işlem güvenliği verileri (IP, çerez kayıtları).
      </p>

      <h2>3. İşleme Amaçları</h2>
      <p>
        Randevu ve onarım hizmetlerinin sunulması, müşteri ilişkilerinin yürütülmesi,
        sözleşmesel ve yasal yükümlülüklerin (fatura, garanti, muhasebe) yerine
        getirilmesi, hizmet kalitesi ve güvenliğinin sağlanması.
      </p>

      <h2>4. Hukuki Sebepler (KVKK m.5)</h2>
      <ul>
        <li>Bir sözleşmenin kurulması veya ifası için gerekli olması,</li>
        <li>Hukuki yükümlülüğün yerine getirilmesi,</li>
        <li>Meşru menfaat (hizmet güvenliği ve iyileştirme),</li>
        <li>Analitik çerezler bakımından: açık rızanız.</li>
      </ul>

      <h2>5. Aktarım</h2>
      <p>
        Veriler; yasal yükümlülükler kapsamında yetkili kamu kurumlarına ve hizmet
        aldığımız tedarikçilere (barındırma, güvenlik/CDN ve analitik) mevzuata uygun şekilde
        aktarılabilir. Web barındırma, güvenlik/CDN (Cloudflare) ve yalnızca açık rızanızla
        etkinleştirilen site analitiği (Google Analytics) altyapıları kapsamında yurt dışı sunuculara
        mevzuata uygun aktarım söz konusu olabilir.
      </p>

      <h2>6. Haklarınız (KVKK m.11)</h2>
      <p>
        Verilerinizin işlenip işlenmediğini öğrenme, düzeltme, silme/yok edilmesini
        isteme, işlemeye itiraz etme ve zararın giderilmesini talep etme haklarına
        sahipsiniz. Başvurularınızı{' '}
        <a href={`/${locale}/veri-silme-talebi`} style={{ color: '#d4af37', textDecoration: 'underline' }}>
          Veri Silme / Başvuru
        </a>{' '}
        sayfası üzerinden iletebilirsiniz.
      </p>
    </main>
  );
}
