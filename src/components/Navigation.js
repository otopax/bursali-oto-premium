import HamburgerMenu from './HamburgerMenu';
import Link from 'next/link';

const LABELS = {
  tr: ['Kütüphane', 'VIP Garaj', 'Hakkımızda', 'Fiyatlandırma'],
  en: ['Library', 'VIP Garage', 'About Us', 'Pricing'],
  ru: ['Библиотека', 'VIP-гараж', 'О нас', 'Цены'],
  uk: ['Бібліотека', 'VIP-гараж', 'Про нас', 'Ціни'],
  ar: ['المكتبة', 'كراج VIP', 'من نحن', 'الأسعار'],
};

export default function Navigation({ locale }) {
  const [library, garage, about, pricing] = LABELS[locale] || LABELS.en;
  return (
    <nav className="navbar">
      <div className="container nav-container">
        <Link href={`/${locale}`} className="logo">
          BURSALI OTO SERVİS
        </Link>
        
        {/* Hamburger Icon (Mobile Only) */}
        <HamburgerMenu />
        
        {/* Desktop and Mobile Menu Links */}
        <div className="nav-links">
          <Link href={`/${locale}/kutuphane`} aria-label="Kütüphane" className="nav-link">
            {library}
          </Link>

          <Link href={`/${locale}/vip-garaj`} aria-label="VIP Garaj" className="nav-link">
            {garage}
          </Link>
          
          <Link href={`/${locale}/hakkimizda`} aria-label="Hakkımızda" className="nav-link">
            {about}
          </Link>

          <Link href={`/${locale}/seffaf-fiyatlandirma`} aria-label="Şeffaf Fiyatlandırma" className="nav-link">
            {pricing}
          </Link>
          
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
