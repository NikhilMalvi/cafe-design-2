import { Link } from 'react-router-dom';
import { ArrowUpRight, InstagramLogo } from '@phosphor-icons/react';
import { cafe } from '../data/cafe';
import { getOpenStatus } from '../utils/hours';

export function Footer() {
  const status = getOpenStatus(cafe.hours, cafe.timeZone);
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer surface-espresso">
      <div className="container">
        <div className="footer-grid">
          <div>
            <p className="footer-brand">{cafe.name}</p>
            <p className="footer-text">{cafe.address}</p>
            {cafe.phone ? (
              <p className="footer-text tabular">
                <a className="footer-link" href={`tel:${cafe.phone.replace(/\s+/g, '')}`}>
                  {cafe.phone}
                </a>
              </p>
            ) : (
              <p className="footer-text tabular">{cafe.phonePlaceholder}</p>
            )}
            {cafe.instagramUrl && (
              <p className="footer-text">
                <a
                  className="footer-link"
                  href={cafe.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <InstagramLogo size={16} weight="regular" aria-hidden="true" />
                  <span>Instagram</span>
                  <ArrowUpRight size={14} weight="regular" aria-hidden="true" />
                </a>
              </p>
            )}
          </div>

          <div>
            <h2 className="footer-heading">Today’s hours</h2>
            <p className="footer-text tabular">
              {status.today.day}: {status.todayHours}
            </p>
            <p className="footer-status">
              {status.confirmed && (
                <span
                  className={`footer-status-dot${status.isOpen ? ' is-open' : ''}`}
                  aria-hidden="true"
                />
              )}
              <span>{status.confirmed ? status.label : '[Open or closed status]'}</span>
            </p>
            <p style={{ marginTop: 'var(--space-14)' }}>
              {cafe.mapsUrl ? (
                <a
                  className="footer-link"
                  href={cafe.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Get directions</span>
                  <ArrowUpRight size={14} weight="regular" aria-hidden="true" />
                </a>
              ) : (
                <Link className="footer-link" to="/contact#directions">
                  Get directions
                </Link>
              )}
            </p>
          </div>

          <div>
            <h2 className="footer-heading">Pages</h2>
            <ul className="footer-nav-list">
              <li>
                <Link className="footer-link" to="/">
                  Home
                </Link>
              </li>
              <li>
                <Link className="footer-link" to="/menu">
                  Menu
                </Link>
              </li>
              <li>
                <Link className="footer-link" to="/about">
                  About
                </Link>
              </li>
              <li>
                <Link className="footer-link" to="/gallery">
                  Gallery
                </Link>
              </li>
              <li>
                <Link className="footer-link" to="/contact">
                  Contact
                </Link>
              </li>
              <li>
                <Link className="footer-link" to="/contact#book">
                  Book a table
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {year} {cafe.name}
          </span>
          <span>{cafe.cityPlaceholder}</span>
        </div>
      </div>
    </footer>
  );
}
