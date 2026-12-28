import { Link } from 'react-router-dom';
import { ArrowUp, ArrowUpRight, InstagramLogo } from '@phosphor-icons/react';
import { cafe } from '../data/cafe';
import { getOpenStatus } from '../utils/hours';

export function Footer() {
  const status = getOpenStatus(cafe.hours, cafe.timeZone);
  const year = new Date().getFullYear();

  const handleBackToTop = () => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <footer className="site-footer surface-dark">
      {/* Understated architectural watermark behind Visit column */}
      <span className="footer-watermark" aria-hidden="true">
        {cafe.name}
      </span>

      <div className="container footer-inner">
        <div className="footer-top-band">
          <div className="footer-top-copy">
            <h2 className="footer-headline">
              Visit {cafe.name} on 12th Main
            </h2>
            <p className="footer-live-line mono">
              {status.confirmed && status.isOpen && (
                <span className="footer-status-dot is-open" aria-hidden="true" />
              )}
              <span>
                {status.today.day} · {status.todayHours}
                {status.confirmed ? ` · ${status.label}` : ''}
              </span>
            </p>
          </div>

          <div className="footer-top-actions">
            <Link to="/contact#book" className="btn btn-ivory">
              Send a message
            </Link>
            <Link to="/menu" className="footer-nav-link">
              View the menu
            </Link>
          </div>
        </div>

        <div className="footer-directory">
          <div className="footer-col">
            <h3 className="footer-heading mono">Visit</h3>
            <p className="footer-text">{cafe.address}</p>
            <p className="footer-meta-line mono">{cafe.cityPlaceholder}</p>
            <div className="footer-link-row">
              {cafe.mapsUrl ? (
                <a
                  className="footer-nav-link"
                  href={cafe.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Get directions</span>
                  <ArrowUpRight size={16} weight="regular" aria-hidden="true" />
                </a>
              ) : (
                <Link className="footer-nav-link" to="/contact#directions">
                  Get directions
                </Link>
              )}
            </div>
          </div>

          <div className="footer-col">
            <h3 className="footer-heading mono">Contact</h3>
            <ul className="footer-list">
              <li>
                {cafe.phone ? (
                  <a
                    className="footer-nav-link mono"
                    href={`tel:${cafe.phone.replace(/\s+/g, '')}`}
                  >
                    {cafe.phone}
                  </a>
                ) : (
                  <span className="footer-text mono">{cafe.phonePlaceholder}</span>
                )}
              </li>
              {cafe.email && (
                <li>
                  <a className="footer-nav-link" href={`mailto:${cafe.email}`}>
                    {cafe.email}
                  </a>
                </li>
              )}
              {cafe.instagramUrl && (
                <li>
                  <a
                    className="footer-nav-link"
                    href={cafe.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <InstagramLogo size={16} weight="regular" aria-hidden="true" />
                    <span>{cafe.instagramHandle || 'Instagram'}</span>
                    <ArrowUpRight size={16} weight="regular" aria-hidden="true" />
                  </a>
                </li>
              )}
            </ul>
          </div>

          <div className="footer-col">
            <h3 className="footer-heading mono">Explore</h3>
            <ul className="footer-sitemap">
              <li>
                <Link className="footer-nav-link" to="/">
                  Home
                </Link>
              </li>
              <li>
                <Link className="footer-nav-link" to="/gallery">
                  Gallery
                </Link>
              </li>
              <li>
                <Link className="footer-nav-link" to="/menu">
                  Menu
                </Link>
              </li>
              <li>
                <Link className="footer-nav-link" to="/contact">
                  Contact
                </Link>
              </li>
              <li>
                <Link className="footer-nav-link" to="/about">
                  About
                </Link>
              </li>
              <li>
                <Link className="footer-nav-link" to="/contact#book">
                  Message
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span className="mono">
            © {year} {cafe.name}
          </span>
          <button
            type="button"
            className="footer-top-btn mono"
            onClick={handleBackToTop}
            aria-label="Back to top"
          >
            <span>Back to top</span>
            <ArrowUp size={16} weight="regular" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
