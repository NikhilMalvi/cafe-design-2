import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from '@phosphor-icons/react';
import { PageMeta } from '../components/PageMeta';
import { Reveal } from '../components/Reveal';
import { cafe, getHouseFavourites } from '../data/cafe';
import { formatDayHours, getNowInTimeZone, getOpenStatus } from '../utils/hours';

export function HomePage() {
  const status = getOpenStatus(cafe.hours, cafe.timeZone);
  const cafeNow = getNowInTimeZone(cafe.timeZone);
  const favourites = getHouseFavourites();
  const [selectedMenuId, setSelectedMenuId] = useState(cafe.menu[0]?.id ?? 'coffee');

  const activeCategory =
    cafe.menu.find((category) => category.id === selectedMenuId) ?? cafe.menu[0];

  // Three distinct photos across Inside, Food and drink, and Outside
  const galleryStrip = [
    cafe.galleryGroups[0]?.photos[2], // inside-tables
    cafe.galleryGroups[1]?.photos[3], // food-sourdough
    cafe.galleryGroups[2]?.photos[0], // outside-street
  ].filter((photo): photo is NonNullable<typeof photo> => Boolean(photo));

  const heroSecondaryPhoto = cafe.galleryGroups[1]?.photos[5]; // food-iced-tall
  const heroHandsPhoto = cafe.galleryGroups[1]?.photos[2]; // food-hands
  const featurePhoto = cafe.galleryGroups[1]?.photos[0]; // food-cups-circle

  const proofPoints = [
    'Small-batch weekly roast',
    'Baked fresh before 8am',
    'Laptop-free window seats',
    'Filter, espresso and sourdough',
  ];

  const dailyRhythm = [
    {
      time: '8am',
      title: 'Doors open and morning bake',
      detail: 'Espresso, croissants, and cardamom knots warm from the oven.',
    },
    {
      time: '10:30am',
      title: 'Filter bar and small plates',
      detail: 'Hand-poured single-origin coffee alongside sourdough plates.',
    },
    {
      time: '4pm',
      title: 'Quiet afternoon hours',
      detail: 'A softer pace at the long oak tables until evening close.',
    },
  ];

  return (
    <>
      <PageMeta
        title={`${cafe.name} — Neighbourhood coffee room and bakery`}
        description={`Opening hours, house favourites, menu preview, directions, and contact details for ${cafe.name}.`}
      />

      {/* Monumental poster masthead + stepped 3-frame architectural collage */}
      <section className="hero-poster">
        <div className="container">
          <div className="hero-poster-top motion-enter-up">
            <div className="hero-poster-headline">
              <p className="hero-eyebrow mono">12th Main, Indiranagar · Est. 2024</p>
              <h1 className="hero-poster-title">{cafe.headline}</h1>
            </div>

            <div className="hero-poster-aside">
              <p className="hero-poster-tagline">{cafe.tagline}</p>
              <div className="actions-row">
                <Link to="/menu" className="btn btn-primary btn-lg">
                  See the menu
                </Link>
                <Link to="/contact#hours" className="btn-text">
                  <span>Plan your visit</span>
                  <ArrowRight size={16} weight="regular" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          <div className="hero-collage motion-enter-photo">
            <figure className="hero-collage-anchor">
              <img
                src={cafe.heroImage.src}
                alt={cafe.heroImage.alt}
                width={cafe.heroImage.width}
                height={cafe.heroImage.height}
                className="hero-collage-img"
                style={{ objectPosition: '32% 56%' }}
                fetchPriority="high"
              />
            </figure>

            {heroSecondaryPhoto && (
              <figure className="hero-collage-tall">
                <img
                  src={heroSecondaryPhoto.src}
                  alt={heroSecondaryPhoto.alt}
                  width={heroSecondaryPhoto.width}
                  height={heroSecondaryPhoto.height}
                  className="hero-collage-img"
                  fetchPriority="high"
                />
                <figcaption className="hero-collage-caption mono">
                  <span>Today · {status.today.day.slice(0, 3)}</span>
                  <span>{status.todayHours}</span>
                </figcaption>
              </figure>
            )}

            <div className="hero-collage-stack">
              <div className="hero-live-tile surface-dark">
                <span className="hero-live-label mono">
                  {status.confirmed && status.isOpen && (
                    <span className="hero-live-dot is-open" aria-hidden="true" />
                  )}
                  <span>{status.confirmed ? status.label : cafe.cityPlaceholder}</span>
                </span>
                <p className="hero-live-address">14, 12th Main Road</p>
                {cafe.mapsUrl ? (
                  <a
                    href={cafe.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hero-live-link"
                  >
                    <span>Google Maps</span>
                    <ArrowUpRight size={16} weight="regular" aria-hidden="true" />
                  </a>
                ) : (
                  <Link to="/contact#directions" className="hero-live-link">
                    <span>Get directions</span>
                    <ArrowRight size={16} weight="regular" aria-hidden="true" />
                  </Link>
                )}
              </div>

              {heroHandsPhoto && (
                <figure className="hero-collage-detail">
                  <img
                    src={heroHandsPhoto.src}
                    alt={heroHandsPhoto.alt}
                    width={heroHandsPhoto.width}
                    height={heroHandsPhoto.height}
                    className="hero-collage-img"
                    fetchPriority="high"
                  />
                </figure>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Quiet 4-item proof strip on Sand */}
      <section className="proof-strip band-sand" aria-label="Cafe highlights">
        <div className="container">
          <ul className="proof-list">
            {proofPoints.map((point) => (
              <li key={point} className="proof-item">
                {point}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* House favourites on Parchment */}
      <section className="section" aria-labelledby="favourites-heading">
        <div className="container">
          <div className="section-heading-row">
            <h2 id="favourites-heading">House favourites</h2>
            <Link to="/menu" className="btn-text">
              <span>View full menu</span>
              <ArrowRight size={16} weight="regular" aria-hidden="true" />
            </Link>
          </div>

          <div className="favourites-grid">
            {favourites.map((item, index) => (
              <Reveal key={item.id} delay={index * 50}>
                <figure className="favourite-figure">
                  <Link to={`/menu#${item.categoryId}`} className="favourite-link">
                    <img
                      src={item.photo.src}
                      alt={item.photo.alt}
                      width={item.photo.width}
                      height={item.photo.height}
                      className="favourite-image"
                      style={
                        item.photo.objectPosition
                          ? { objectPosition: item.photo.objectPosition }
                          : undefined
                      }
                      loading="lazy"
                      decoding="async"
                    />
                  </Link>
                  <figcaption className="favourite-caption">
                    <div className="favourite-meta-row">
                      <Link to={`/menu#${item.categoryId}`} className="favourite-name-link">
                        {item.name}
                      </Link>
                      <span className="favourite-price mono">{item.price}</span>
                    </div>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Daily rhythm on dark Olive band (monochrome cream ink, no second accent hue) */}
      <section className="section band-olive surface-dark" aria-labelledby="rhythm-heading">
        <div className="container home-rhythm-grid">
          {featurePhoto && (
            <Reveal delay={40}>
              <figure className="home-rhythm-media">
                <img
                  src={featurePhoto.src}
                  alt={featurePhoto.alt}
                  width={featurePhoto.width}
                  height={featurePhoto.height}
                  className="home-rhythm-photo"
                  loading="lazy"
                  decoding="async"
                />
              </figure>
            </Reveal>
          )}

          <div className="home-rhythm-copy">
            <h2 id="rhythm-heading" className="on-dark-heading">
              A day on 12th Main
            </h2>
            <p className="on-dark-body rhythm-lead">
              Coffee is roasted once a week in small lots, and every loaf and croissant is baked on site before opening.
            </p>

            <ul className="rhythm-list">
              {dailyRhythm.map((slot, index) => (
                <li key={slot.time} className="rhythm-row-wrap">
                  <Reveal delay={index * 50}>
                    <div className="rhythm-row">
                      <span className="rhythm-time mono">{slot.time}</span>
                      <span className="rhythm-content">
                        <span className="rhythm-title">{slot.title}</span>
                        <span className="rhythm-detail">{slot.detail}</span>
                      </span>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>

            <div className="actions-row rhythm-actions">
              <Link to="/about" className="btn btn-ivory">
                Read our story
              </Link>
              <Link to="/contact#book" className="footer-nav-link">
                Send a message
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Menu Preview on Sand */}
      {activeCategory && (
        <section className="section band-sand" aria-labelledby="menu-preview-heading">
          <div className="container">
            <div className="section-heading-row menu-preview-top">
              <div>
                <h2 id="menu-preview-heading">Menu</h2>
                <p className="menu-preview-note">{cafe.currencyNote}</p>
              </div>
              <Link to={`/menu#${activeCategory.id}`} className="btn btn-secondary">
                Open full menu
              </Link>
            </div>

            <div className="tab-bar" role="tablist" aria-label="Menu preview categories">
              {cafe.menu.map((category) => {
                const isSelected = category.id === activeCategory.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    id={`home-tab-${category.id}`}
                    aria-selected={isSelected}
                    aria-controls={`home-panel-${category.id}`}
                    className={`tab-button${isSelected ? ' is-active' : ''}`}
                    onClick={() => setSelectedMenuId(category.id)}
                  >
                    <span>{category.title}</span>
                    <span className="tab-count mono">{category.items.length}</span>
                  </button>
                );
              })}
            </div>

            <div
              key={activeCategory.id}
              id={`home-panel-${activeCategory.id}`}
              role="tabpanel"
              aria-labelledby={`home-tab-${activeCategory.id}`}
              className="menu-preview-panel motion-enter-up"
            >
              <figure className="menu-preview-media">
                <img
                  src={activeCategory.photo.src}
                  alt={activeCategory.photo.alt}
                  width={activeCategory.photo.width}
                  height={activeCategory.photo.height}
                  className="menu-preview-photo"
                  style={
                    activeCategory.photo.objectPosition
                      ? { objectPosition: activeCategory.photo.objectPosition }
                      : undefined
                  }
                  loading="lazy"
                  decoding="async"
                />
              </figure>

              <div className="menu-preview-sheet">
                <div className="menu-preview-sheet-head">
                  <h3>{activeCategory.title}</h3>
                  <span className="menu-preview-count mono">
                    {activeCategory.items.length} items
                  </span>
                </div>

                <ul className="ledger-list">
                  {activeCategory.items.slice(0, 5).map((item) => (
                    <li key={item.id} className="ledger-item">
                      <div className="ledger-line">
                        <span className="ledger-name">{item.name}</span>
                        <span className="ledger-dots" aria-hidden="true" />
                        <span className="ledger-price mono">{item.price}</span>
                      </div>
                      {item.description && (
                        <p className="ledger-desc">{item.description}</p>
                      )}
                    </li>
                  ))}
                </ul>

                <div className="menu-preview-foot">
                  <Link to={`/menu#${activeCategory.id}`} className="btn-text">
                    <span>See all {activeCategory.title.toLowerCase()}</span>
                    <ArrowRight size={16} weight="regular" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* About and founders spread on Parchment */}
      <section className="section" aria-labelledby="about-note-heading">
        <div className="container home-about-grid">
          <img
            src={cafe.aboutPreview.photo.src}
            alt={cafe.aboutPreview.photo.alt}
            width={cafe.aboutPreview.photo.width}
            height={cafe.aboutPreview.photo.height}
            className="home-about-image"
            style={
              cafe.aboutPreview.photo.objectPosition
                ? { objectPosition: cafe.aboutPreview.photo.objectPosition }
                : undefined
            }
            loading="lazy"
            decoding="async"
          />

          <div className="home-about-body">
            <h2 id="about-note-heading">About {cafe.name}</h2>
            <p>{cafe.aboutPreview.text}</p>

            {cafe.about.founders.length > 0 && (
              <ul className="home-founders-inline">
                {cafe.about.founders.map((person) => (
                  <li key={person.name} className="home-founder-line">
                    <span className="home-founder-name">{person.name}</span>
                    <span className="home-founder-role mono">{person.role}</span>
                  </li>
                ))}
              </ul>
            )}

            <div>
              <Link to="/about" className="btn-text">
                <span>Read our story</span>
                <ArrowRight size={16} weight="regular" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery triptych strip on Sand */}
      <section className="section band-sand" aria-labelledby="gallery-strip-heading">
        <div className="container">
          <div className="section-heading-row">
            <h2 id="gallery-strip-heading">Inside and outside</h2>
            <Link to="/gallery" className="btn-text">
              <span>See the gallery</span>
              <ArrowRight size={16} weight="regular" aria-hidden="true" />
            </Link>
          </div>

          <div className="home-strip-grid">
            {galleryStrip.map((photo) => (
              <Link
                key={photo.id}
                to="/gallery"
                aria-label={`View ${photo.caption} in the gallery`}
                className="home-strip-link"
              >
                <span className="home-strip-frame">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    className="home-strip-image"
                    loading="lazy"
                    decoding="async"
                  />
                </span>
                <span className="home-strip-caption">{photo.caption}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Plan your visit + compact horizontal hours strip on Parchment */}
      <section className="section" aria-labelledby="hours-snapshot-heading">
        <div className="container">
          <div className="home-visit-top">
            <div>
              <h2 id="hours-snapshot-heading">Plan your visit</h2>
              <p className="home-hours-address">{cafe.address}</p>
              <p className="home-hours-tz mono">{cafe.cityPlaceholder}</p>
            </div>

            <div className="actions-row">
              <Link to="/contact#book" className="btn btn-primary">
                Send a message
              </Link>
              {cafe.mapsUrl ? (
                <a
                  href={cafe.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  <span>Get directions</span>
                  <ArrowUpRight size={16} weight="regular" aria-hidden="true" />
                </a>
              ) : (
                <Link to="/contact#directions" className="btn btn-secondary">
                  Get directions
                </Link>
              )}
            </div>
          </div>

          <ul className="hours-strip">
            {cafe.hours.map((entry) => {
              const isToday = entry.dayIndex === cafeNow.dayIndex;
              return (
                <li
                  key={entry.day}
                  className={`hours-strip-cell${isToday ? ' is-today' : ''}${entry.closed ? ' is-closed' : ''}`}
                  aria-current={isToday ? 'date' : undefined}
                >
                  <span className="hours-strip-day">
                    <span>{entry.day.slice(0, 3)}</span>
                    {isToday && <span className="hours-strip-today mono">Today</span>}
                  </span>
                  <span className="hours-strip-time mono">{formatDayHours(entry)}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
}
