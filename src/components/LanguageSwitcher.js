'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { UI_TEXT } from '@/lib/uiText';

const LOCALES = ['tr', 'en', 'ru', 'uk', 'ar'];

export default function LanguageSwitcher({ locale = 'tr' }) {
  const pathname = usePathname() || `/${locale}`;
  const t = UI_TEXT[locale] || UI_TEXT.en;
  const subPath = pathname.replace(/^\/(tr|en|ru|uk|ar)(?=\/|$)/, '');

  const handleSelect = (code) => {
    document.cookie = `NEXT_LOCALE=${code}; path=/; max-age=31536000; SameSite=Lax`;
    const navLinks = document.querySelector('.nav-links');
    if (navLinks && navLinks.classList.contains('mobile-open')) {
      navLinks.classList.remove('mobile-open');
    }
  };

  return (
    <div className="lang-switcher" role="navigation" aria-label={t.langSwitcherLabel}>
      {LOCALES.map((code) => {
        const href = `/${code}${subPath}`;
        const isActive = code === locale;
        return (
          <Link
            key={code}
            href={href}
            hrefLang={code}
            aria-current={isActive ? 'true' : undefined}
            className={isActive ? 'lang-pill active' : 'lang-pill'}
            onClick={() => handleSelect(code)}
          >
            {code.toUpperCase()}
          </Link>
        );
      })}
    </div>
  );
}
