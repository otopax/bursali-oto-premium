'use client';
import { useState, Suspense } from 'react';
import { useSearchParams, useParams } from 'next/navigation';

const REVIEW_URL = 'https://g.page/r/CcbQoQMYPX4ZEBM/review';

const T = {
  tr: { title: 'Hizmetimizi Değerlendirin', intro: 'Servis deneyiminiz bizim için değerli. Bir puan seçin; isterseniz not bırakın.', note: 'Notunuz (isteğe bağlı)', send: 'Bize Gönder', sending: 'Gönderiliyor...', thanks: 'Teşekkürler', saved: 'Geri bildiriminizi aldık.', google: "Google'da yorum yazın", or: 'Google yorumu her müşterimize açıktır.', error: 'Bir hata oluştu, lütfen daha sonra tekrar deneyin.', star: 'yıldız' },
  en: { title: 'Rate Our Service', intro: 'Your experience matters to us. Pick a rating and leave a note if you like.', note: 'Your note (optional)', send: 'Send to us', sending: 'Sending...', thanks: 'Thank you', saved: 'We received your feedback.', google: 'Write a Google review', or: 'The Google review is open to every customer.', error: 'Something went wrong, please try again later.', star: 'stars' },
  ru: { title: 'Оцените наш сервис', intro: 'Ваш опыт важен для нас. Выберите оценку и при желании оставьте комментарий.', note: 'Комментарий (по желанию)', send: 'Отправить нам', sending: 'Отправка...', thanks: 'Спасибо', saved: 'Мы получили ваш отзыв.', google: 'Оставить отзыв в Google', or: 'Отзыв в Google доступен каждому клиенту.', error: 'Произошла ошибка, попробуйте позже.', star: 'звёзд' },
  uk: { title: 'Оцініть наш сервіс', intro: 'Ваш досвід важливий для нас. Оберіть оцінку та за бажанням залиште коментар.', note: 'Коментар (за бажанням)', send: 'Надіслати нам', sending: 'Надсилання...', thanks: 'Дякуємо', saved: 'Ми отримали ваш відгук.', google: 'Залишити відгук у Google', or: 'Відгук у Google доступний кожному клієнту.', error: 'Сталася помилка, спробуйте пізніше.', star: 'зірок' },
  ar: { title: 'قيّم خدمتنا', intro: 'تجربتك تهمنا. اختر تقييماً واترك ملاحظة إن أردت.', note: 'ملاحظتك (اختياري)', send: 'أرسل إلينا', sending: 'جارٍ الإرسال...', thanks: 'شكراً لك', saved: 'وصلتنا ملاحظاتك.', google: 'اكتب تقييماً على Google', or: 'تقييم Google متاح لجميع العملاء.', error: 'حدث خطأ، يرجى المحاولة لاحقاً.', star: 'نجوم' },
};

const box = { maxWidth: 480, margin: '0 auto', padding: '2rem 1.5rem', textAlign: 'center' };
const googleLink = { display: 'block', padding: '0.9rem 1rem', borderRadius: 10, border: '1px solid var(--accent-gold, #d4af37)', color: 'var(--accent-gold, #d4af37)', fontWeight: 700, textDecoration: 'none', marginTop: '1rem' };

function ReviewForm() {
  const searchParams = useSearchParams();
  const params = useParams();
  const t = T[params?.locale] || T.tr;
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [failed, setFailed] = useState(false);

  const submit = async () => {
    setBusy(true);
    setFailed(false);
    try {
      const res = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ workOrderId: searchParams.get('wid') || '', tenantId: searchParams.get('tid') || '', rating, comment }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setDone(true);
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  };

  return (
    <main style={{ minHeight: '100vh', paddingTop: 110, paddingBottom: 100 }}>
      <div className="glass-panel" style={box}>
        <h1 style={{ color: 'var(--accent-gold, #d4af37)', fontSize: '1.8rem', marginBottom: '0.75rem' }}>{done ? t.thanks : t.title}</h1>
        <p style={{ marginBottom: '1.25rem', lineHeight: 1.6 }}>{done ? t.saved : t.intro}</p>
        {!done && (
          <>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '0.4rem', marginBottom: '1.25rem' }}>
              {[1, 2, 3, 4, 5].map((star) => (
                <button key={star} type="button" aria-label={star + ' ' + t.star} aria-pressed={rating === star} onClick={() => setRating(star)}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '2.8rem', lineHeight: 1, padding: '0.2rem', color: rating >= star ? '#facc15' : '#52525b' }}>★</button>
              ))}
            </div>
            <textarea rows={4} placeholder={t.note} aria-label={t.note} value={comment} onChange={(e) => setComment(e.target.value)}
              style={{ width: '100%', padding: '0.75rem', borderRadius: 10, border: '1px solid #3f3f46', background: '#18181b', color: '#fff', marginBottom: '1rem', font: 'inherit' }} />
            <button type="button" className="btn btn-gold" disabled={!rating || busy} onClick={submit} style={{ width: '100%', opacity: !rating || busy ? 0.5 : 1 }}>
              {busy ? t.sending : t.send}
            </button>
            {failed && <p role="alert" style={{ color: '#f87171', marginTop: '0.75rem' }}>{t.error}</p>}
          </>
        )}
        <a href={REVIEW_URL} target="_blank" rel="noopener noreferrer" style={googleLink}>{t.google}</a>
        <p style={{ fontSize: '0.85rem', opacity: 0.7, marginTop: '0.5rem' }}>{t.or}</p>
      </div>
    </main>
  );
}

export default function ReviewPage() {
  return (
    <Suspense fallback={null}>
      <ReviewForm />
    </Suspense>
  );
}
