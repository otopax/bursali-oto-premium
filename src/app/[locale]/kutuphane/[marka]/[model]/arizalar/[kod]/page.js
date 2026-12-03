import { notFound, permanentRedirect } from 'next/navigation';
import { getBrandTree } from '@/lib/vehicleTree';

export const dynamic = 'force-dynamic';

// Eski arıza kodu adresleri: marka varsa marka kütüphane sayfasına kalıcı yönlendirme, yoksa 404.
export default async function FaultCodeLegacyPage({ params }) {
  const { locale, marka } = await params;

  const brandTree = await getBrandTree(marka);
  if (!brandTree) notFound();

  permanentRedirect(`/${locale}/kutuphane/${marka}`);
}
