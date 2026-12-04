import { permanentRedirect } from 'next/navigation';

export default async function ServiceSeoPage({ params }) {
  const { locale } = await params;
  permanentRedirect(`/${locale}/otomatik-sanziman-tamiri`);
}
