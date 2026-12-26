import { Link } from 'react-router-dom';
import { BookOpenText, EnvelopeSimple, MapPin } from '@phosphor-icons/react';
import { cafe } from '../data/cafe';

interface MobileActionBarProps {
  hidden: boolean;
}

export function MobileActionBar({ hidden }: MobileActionBarProps) {
  return (
    <nav
      className={`phone-action-bar${hidden ? ' is-hidden' : ''}`}
      aria-label="Quick actions"
      aria-hidden={hidden}
    >
      <Link to="/menu" className="phone-action-item" tabIndex={hidden ? -1 : undefined}>
        <BookOpenText size={18} weight="regular" aria-hidden="true" />
        <span>Menu</span>
      </Link>

      {cafe.mapsUrl ? (
        <a
          href={cafe.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="phone-action-item"
          tabIndex={hidden ? -1 : undefined}
        >
          <MapPin size={18} weight="regular" aria-hidden="true" />
          <span>Directions</span>
        </a>
      ) : (
        <Link
          to="/contact#directions"
          className="phone-action-item"
          tabIndex={hidden ? -1 : undefined}
        >
          <MapPin size={18} weight="regular" aria-hidden="true" />
          <span>Directions</span>
        </Link>
      )}

      <Link
        to="/contact#book"
        className="phone-action-item"
        tabIndex={hidden ? -1 : undefined}
      >
        <EnvelopeSimple size={18} weight="regular" aria-hidden="true" />
        <span>Contact</span>
      </Link>
    </nav>
  );
}
