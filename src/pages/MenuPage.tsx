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
      if (offsetLeft < container.scrollLeft || offsetLeft + link.offsetWidth > container.scrollLeft + container.clientWidth) {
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

      {/* Sticky category jump links — scrolls sideways on phones */}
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

      {/* Standout White printed sheet sitting on Paper */}
      <section className="menu-sheet-wrap">
        <div className="container">
          <div className="menu-sheet motion-enter-up">
            <div className="menu-sheet-header">
              <p className="menu-sheet-note">
                {cafe.name} — {cafe.menuNotice}
              </p>
              <Link to="/contact#book" className="btn-text">
                Book a table
              </Link>
            </div>

            {cafe.menu.map((category) => (
              <section
                key={category.id}
                id={category.id}
                className="menu-category"
                aria-labelledby={`${category.id}-heading`}
              >
                <h2 id={`${category.id}-heading`} className="menu-category-title">
                  {category.title}
                </h2>

                <Reveal variant="photo">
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
                  />
                </Reveal>

                <ul className="menu-list">
                  {category.items.map((item) => (
                    <li key={item.id} className="menu-item">
                      <span className="menu-item-name">{item.name}</span>
                      <span className="menu-item-price tabular">{item.price}</span>
                      {item.description && (
                        <span className="menu-item-desc">{item.description}</span>
                      )}
                      {item.dietNote && (
                        <span className="menu-item-diet">{item.dietNote}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </section>
            ))}

            <div className="menu-sheet-footer">
              <p className="menu-sheet-note">
                Diet and allergen notes appear only when confirmed by the cafe.
              </p>
              <Link to="/contact#book" className="btn btn-primary">
                Book a table
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
