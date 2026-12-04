import Image from 'next/image';
import { UI_TEXT } from '@/lib/uiText';

export default function Gallery({ locale = 'tr' }) {
  const visibleCount = 6;
  const t = UI_TEXT[locale] || UI_TEXT.en;
  
  const photos = Array.from({ length: visibleCount }, (_, i) => {
    const num = (i + 1).toString().padStart(2, '0');
    return `/gallery/bursali-oto-servis-fethiye-${num}.jpeg`;
  });

  return (
    <div className="container overflow-x-hidden max-w-full">
      <h2 style={{ textAlign: 'center', marginBottom: '3rem', color: 'var(--text-light)' }}>{t.galleryTitle}</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        {photos.map((src, index) => (
          <div key={index} style={{ 
            position: 'relative', 
            borderRadius: '16px', 
            overflow: 'hidden', 
            aspectRatio: '16 / 9', 
            background: '#18181b',
            border: '1px solid rgba(255,255,255,0.08)' 
          }}>
            <Image 
              src={src} 
              alt={`${t.galleryPhotoAlt} ${index + 1}`}
              title={`${t.galleryPhotoTitle} ${index + 1}`}
              fill
              quality={80}
              style={{ objectFit: 'cover', objectPosition: 'center' }}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              loading="lazy"
            />
          </div>
        ))}
      </div>
      
      <div style={{ textAlign: 'center', marginTop: '1.5rem', width: '100%' }}>
        <a href="https://www.google.com/maps/place/BURSALI+OTO+SERV%C4%B0S/@36.6257216,29.1368531,16z/data=!3m1!4b1!4m6!3m5!1s0x14c043f908136bf7:0x197e3d1803a1d0c6!8m2!3d36.6257216!4d29.1368531!16s%2Fg%2F1hc1n_p_t" className="btn btn-gold" target="_blank" rel="noopener noreferrer" title={t.galleryMapsTitle} style={{ padding: '1rem 3rem', display: 'inline-block', borderRadius: '8px', fontWeight: 'bold', textDecoration: 'none' }}>
          {t.galleryMoreBtn}
        </a>
      </div>
    </div>
  );
}
