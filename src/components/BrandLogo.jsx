'use client';
import { useState } from 'react';
import Image from 'next/image';

export default function BrandLogo({ brand }) {
  const [error, setError] = useState(false);
  // Google favicon servisi bazı alan adlarında küre simgesi döndürüyor
  const DOMAIN_OVERRIDES = {
    bmw: 'bmw.de', 'land-rover': 'landrover.com', renault: 'renault.com.tr',
    dacia: 'dacia.com.tr', skoda: 'skoda.com.tr',
  };
  // rover.com marka ile ilgisiz bir site: baş harf göster
  const noLogo = brand?.slug === 'rover';
  const domain = DOMAIN_OVERRIDES[brand?.slug] || (brand?.slug || '').replace('-benz', '') + '.com';

  if (error || noLogo) {
    return (
      <div className="absolute inset-0 flex items-center justify-center bg-dark-800 text-accent-gold font-bold text-xl rounded-full uppercase z-10">
        {(brand?.name || 'OT').substring(0, 2)}
      </div>
    );
  }

  return (
    <img 
      src={`https://www.google.com/s2/favicons?domain=${domain}&sz=128`}
      alt={`${brand.name} Logosu`}
      width={48}
      height={48}
      className="object-contain w-full h-full z-10"
      onError={() => setError(true)}
    />
  );
}
