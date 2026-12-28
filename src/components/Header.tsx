import { useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { List, X } from '@phosphor-icons/react';
import { cafe } from '../data/cafe';
import { getOpenStatus } from '../utils/hours';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/menu', label: 'Menu' },
  { to: '/about', label: 'About' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
] as const;

interface HeaderProps {
  menuOpen: boolean;
  onMenuOpenChange: (open: boolean) => void;
}

export function Header({ menuOpen, onMenuOpenChange }: HeaderProps) {
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const wasOpenRef = useRef(false);
  const { pathname } = useLocation();
  const status = getOpenStatus(cafe.hours, cafe.timeZone);

  useEffect(() => {
    onMenuOpenChange(false);
  }, [pathname, onMenuOpenChange]);

  useEffect(() => {
    if (menuOpen) {
      wasOpenRef.current = true;
      document.body.style.overflow = 'hidden';
      const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 20);

      const onKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Escape') {
          onMenuOpenChange(false);
          return;
        }
        if (event.key === 'Tab' && overlayRef.current) {
          const focusable = overlayRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled])',
          );
          if (focusable.length === 0) return;
          const first = focusable[0];
          const last = focusable[focusable.length - 1];
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
          }
        }
      };

      document.addEventListener('keydown', onKeyDown);
      return () => {
        window.clearTimeout(focusTimer);
        document.body.style.overflow = '';
        document.removeEventListener('keydown', onKeyDown);
      };
    }

    document.body.style.overflow = '';
    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      triggerRef.current?.focus();
    }
  }, [menuOpen, onMenuOpenChange]);

  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <Link to="/" className="brand-link">
            {cafe.name}
          </Link>

          <nav className="desktop-nav" aria-label="Main">
            <ul className="nav-links">
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <NavLink to={item.to} end={item.to === '/'} className="nav-link">
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="header-right">
            <Link to="/contact#book" className="btn btn-ink desktop-cta">
              Get in touch
            </Link>
            <button
              ref={triggerRef}
              type="button"
              className="menu-toggle"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label="Open menu"
              onClick={() => onMenuOpenChange(true)}
            >
              <List size={18} weight="regular" aria-hidden="true" />
              <span>Menu</span>
            </button>
          </div>
        </div>
      </header>

      <div
        ref={overlayRef}
        id="mobile-menu"
        className={`mobile-menu-overlay${menuOpen ? ' is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        aria-hidden={!menuOpen}
        data-lenis-prevent
      >
        <div className="mobile-menu-top">
          <Link to="/" className="brand-link" onClick={() => onMenuOpenChange(false)}>
            {cafe.name}
          </Link>
          <button
            ref={closeRef}
            type="button"
            className="menu-toggle"
            aria-label="Close menu"
            onClick={() => onMenuOpenChange(false)}
          >
            <X size={18} weight="regular" aria-hidden="true" />
            <span>Close</span>
          </button>
        </div>

        <nav aria-label="Mobile">
          <ul className="mobile-nav-list">
            {NAV_ITEMS.map((item) => (
              <li key={item.to} className="mobile-nav-item">
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className="mobile-nav-link"
                  onClick={() => onMenuOpenChange(false)}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mobile-menu-footer">
          <Link
            to="/contact#book"
            className="btn btn-primary"
            onClick={() => onMenuOpenChange(false)}
          >
            Get in touch
          </Link>
          <p className="mobile-menu-meta mono">
            {status.today.day} · {status.todayHours}
            {status.confirmed ? ` · ${status.label}` : ''}
          </p>
          <p className="mobile-menu-meta">{cafe.address}</p>
        </div>
      </div>
    </>
  );
}
