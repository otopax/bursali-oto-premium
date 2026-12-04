import HamburgerMenu from './HamburgerMenu';
import LanguageSwitcher from './LanguageSwitcher';
import Link from 'next/link';
import { UI_TEXT } from '@/lib/uiText';

export default function Navigation({ locale = 'tr' }) {
  const t = UI_TEXT[locale] || UI_TEXT.en;
  return (
    <nav className="navbar">
      <div className="container nav-container">
        <Link href={`/${locale}`} className="logo">
          BURSALI OTO SERVİS
        </Link>
        
        {/* Hamburger Icon (Mobile Only) */}
        <HamburgerMenu locale={locale} />
        
        {/* Desktop and Mobile Menu Links */}
        <div className="nav-links">
          <Link href={`/${locale}/kutuphane`} aria-label={t.navLibrary} className="nav-link">
            {t.navLibrary}
          </Link>

          <Link href={`/${locale}/otomatik-sanziman-tamiri`} aria-label={t.navTransmission} className="nav-link">
            {t.navTransmission}
          </Link>
          
          <Link href={`/${locale}/hakkimizda`} aria-label={t.navAbout} className="nav-link">
            {t.navAbout}
          </Link>

          <Link href={`/${locale}/seffaf-fiyatlandirma`} aria-label={t.navPricing} className="nav-link">
            {t.navPricing}
          </Link>

          <LanguageSwitcher locale={locale} />
          
        </div>
      </div>
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes blink-sanal-usta {
          0% { opacity: 1; color: #ffb700; text-shadow: 0 0 5px rgba(255, 183, 0, 0.5); }
          50% { opacity: 0.6; color: #ff4500; text-shadow: 0 0 15px rgba(255, 69, 0, 0.9); }
          100% { opacity: 1; color: #ffb700; text-shadow: 0 0 5px rgba(255, 183, 0, 0.5); }
        }
        .nav-links a.active {
          color: #ffb700;
          font-weight: bold;
        }
      `}} />
    </nav>
  );
}
