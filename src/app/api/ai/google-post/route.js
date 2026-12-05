import { NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';

import { auth } from '@/auth';
import { can } from '@/lib/authz';

export async function POST(req) {
  try {
    const session = await auth();
    if (!session || !can(session.user, 'GooglePost.Create')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { workOrder, vehicle, customer, items } = await req.json();

    if (!workOrder || !vehicle) {
      return NextResponse.json({ error: 'Eksik veri' }, { status: 400 });
    }

    const ai = new GoogleGenAI({ apiKey: process.env.GOOGLE_GENERATIVE_AI_API_KEY });
    
    // İşlemleri metne çevir
    const doneItems = items && items.length > 0 
      ? items.map(i => i.name).join(', ') 
      : 'Genel Bakım ve Kontrol';

    const prompt = `
    Sen Bursalı Oto Servis'in (Fethiye'de premium araç servisi) sosyal medya ve SEO uzmanısın.
    Aşağıdaki tamamlanan servis işlemi için Google İşletme Profili (Google My Business) veya Instagram'da paylaşılacak çok dikkat çekici, güven veren ve SEO uyumlu bir gönderi metni hazırla.
    
    Araç: ${vehicle.year || ''} ${vehicle.brand} ${vehicle.model}
    Şikayet: ${workOrder.complaint || 'Periyodik bakım zamanı gelmişti.'}
    Yapılan İşlemler: ${doneItems}
    
    Kurallar:
    1. Metin çok uzun olmasın (max 3-4 paragraf).
    2. Müşteri adını (Gizlilik gereği) KULLANMA.
    3. Fethiye, marka cihazıyla teşhis ve yazılı teklif vurguları yap. Garanti, orijinal parça, yetkili servis veya premium üstünlük iddiası yazma.
    4. Emojiler kullan.
    5. Gönderinin sonuna alakalı hashtagler ekle (Örn: #FethiyeBMWServisi #FethiyeOtoTamir #AudiQ5 vs.)
    6. Sondaki iletişim bilgisi olarak şu formatı kullan: 📍 Taşyaka, 264. Sk. Sanayi Sitesi 1/2, 48300 Fethiye/Muğla 📞 +90 554 881 20 21
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return NextResponse.json({ success: true, post: response.text });
  } catch (error) {
    console.error('Google Post API Error:', error);
    return NextResponse.json({ success: false, error: 'Internal Server Error' }, { status: 500 });
  }
}
