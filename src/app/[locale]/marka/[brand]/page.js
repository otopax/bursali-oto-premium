import { permanentRedirect } from 'next/navigation';
import { getBrandTree } from '@/lib/vehicleTree';

const BRAND_SERVICE_ROUTES = {
  bmw: 'fethiye-bmw-servisi',
  mercedes: 'fethiye-mercedes-servisi',
  porsche: 'porsche-mercedes-ozel-servis',
};

const CATALOG_BRAND_ALIASES = {
  'range-rover': 'land-rover',
};

export default async function BrandHubPage({ params }) {
  const { locale, brand } = await params;
  const serviceSlug = BRAND_SERVICE_ROUTES[brand];

  if (serviceSlug) {
    permanentRedirect(`/${locale}/${serviceSlug}`);
  }

  const mappedSlug = CATALOG_BRAND_ALIASES[brand] || brand;
  const brandTree = await getBrandTree(mappedSlug);
  if (brandTree) {
    permanentRedirect(`/${locale}/kutuphane/${mappedSlug}`);
  }

  permanentRedirect(`/${locale}/kutuphane`);
}
