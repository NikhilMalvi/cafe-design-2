import { useEffect, useState, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { MobileActionBar } from './MobileActionBar';

interface LayoutProps {
  children: ReactNode;
  hidePhoneBar?: boolean;
}

export function Layout({ children, hidePhoneBar = false }: LayoutProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1);
      const timer = window.setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'auto', block: 'start' });
        }
      }, 40);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header menuOpen={menuOpen} onMenuOpenChange={setMenuOpen} />
      <main id="main" className="main-content">
        {children}
      </main>
      <Footer />
      <MobileActionBar hidden={hidePhoneBar || menuOpen} />
    </>
  );
}
