import { useEffect, useRef, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';
import { AboutPage } from './pages/AboutPage';
import { GalleryPage } from './pages/GalleryPage';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';

export function App() {
  const { pathname } = useLocation();
  const bookingRef = useRef<HTMLElement | null>(null);
  const [bookingOnScreen, setBookingOnScreen] = useState(false);

  useEffect(() => {
    if (pathname !== '/contact') {
      setBookingOnScreen(false);
      return;
    }

    const target = bookingRef.current;
    if (!target) return;

    const observer = new IntersectionObserver(
      (entries) => {
        setBookingOnScreen(entries.some((entry) => entry.isIntersecting));
      },
      { threshold: 0.12 },
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <Layout hidePhoneBar={bookingOnScreen}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/menu" element={<MenuPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/contact" element={<ContactPage bookingRef={bookingRef} />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Layout>
  );
}
