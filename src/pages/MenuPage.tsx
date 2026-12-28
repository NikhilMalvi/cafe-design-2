import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { PageMeta } from '../components/PageMeta';
import { Reveal } from '../components/Reveal';
import { cafe } from '../data/cafe';

export function MenuPage() {
  const [activeCategory, setActiveCategory] = useState(cafe.menu[0]?.id ?? '');

  useEffect(() => {
    const sections = cafe.menu
      .map((cat) => document.getElementById(cat.id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveCategory(visible[0].target.id);
        }
      },
      {
        rootMargin: '-140px 0px -55% 0px',
        threshold: 0,
      },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!activeCategory) return;
    const link = document.querySelector<HTMLAnchorElement>(
      `.menu-cat-link[data-category="${activeCategory}"]`,
    );
    if (link && link.parentElement) {
      const container = link.parentElement;
      const offsetLeft = link.offsetLeft - container.offsetLeft - 16;
      if (
        offsetLeft < container.scrollLeft ||
        offsetLeft + link.offsetWidth > container.scrollLeft + container.clientWidth
      ) {
        container.scrollTo({ left: Math.max(0, offsetLeft), behavior: 'auto' });
      }
    }
  }, [activeCategory]);

  return (
    <>
      <PageMeta
        title={`Menu — ${cafe.name}`}
        description={`Full menu and prices for ${cafe.name}, organised by category.`}
      />

      <section className="page-intro">
        <div className="container">
          <h1>Menu</h1>
          <p className="page-intro-lead">{cafe.currencyNote}</p>
        </div>
      </section>

      {/* Sticky category jump links */}
      <nav className="menu-nav-bar" aria-label="Menu categories">
        <div className="container">
          <div className="menu-nav-scroll">
            {cafe.menu.map((category) => (
              <a
                key={category.id}
                href={`#${category.id}`}
                data-category={category.id}
                className={`menu-cat-link${activeCategory === category.id ? ' is-active' : ''}`}
                aria-current={activeCategory === category.id ? 'true' : undefined}
                onClick={() => setActiveCategory(category.id)}
              >
                {category.title}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* Ivory printed menu folio on Parchment */}
      <section className="menu-sheet-wrap">
        <div className="container">
          <div className="menu-sheet motion-enter-up">
            <div className="menu-folio-masthead">
              <span className="menu-folio-meta mono">
                {cafe.name} · Bengaluru · Tax inclusive
              </span>
              <Link to="/contact#book" className="btn-text">
                Get in touch
              </Link>
            </div>

            {cafe.menu.map((category) => (
              <section
                key={category.id}
                id={category.id}
                className="menu-category"
                aria-labelledby={`${category.id}-heading`}
              >
                <div className="menu-category-head">
                  <h2 id={`${category.id}-heading`} className="menu-category-title">
                    {category.title}
                  </h2>
                  <span className="menu-category-count mono">
                    {category.items.length} items
                  </span>
                </div>

                <Reveal>
                  <img
                    src={category.photo.src}
                    alt={category.photo.alt}
                    width={category.photo.width}
                    height={category.photo.height}
                    className="menu-category-photo"
                    style={
                      category.photo.objectPosition
                        ? { objectPosition: category.photo.objectPosition }
                        : undefined
                    }
                    loading="lazy"
                    decoding="async"
                  />
                </Reveal>

                <ul className="ledger-list">
                  {category.items.map((item) => (
                    <li key={item.id} className="ledger-item">
                      <div className="ledger-line">
                        <span className="ledger-name">
                          <span>{item.name}</span>
                          {item.houseFavourite && (
                            <span className="ledger-fav mono">Favourite</span>
                          )}
                        </span>
                        <span className="ledger-dots" aria-hidden="true" />
                        <span className="ledger-price mono">{item.price}</span>
                      </div>
                      {item.description && (
                        <p className="ledger-desc">{item.description}</p>
                      )}
                      {item.dietNote && (
                        <p className="ledger-diet">{item.dietNote}</p>
                      )}
                    </li>
                  ))}
                </ul>
              </section>
            ))}

            <div className="menu-sheet-footer">
              <p className="menu-sheet-note">
                Diet and allergen notes appear only when confirmed by the cafe
              </p>
              <Link to="/contact#book" className="btn btn-primary">
                Get in touch
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
