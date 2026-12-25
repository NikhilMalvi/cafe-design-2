import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from '@phosphor-icons/react';
import { PageMeta } from '../components/PageMeta';
import { Reveal } from '../components/Reveal';
import { cafe, getHouseFavourites } from '../data/cafe';
import { formatDayHours, getNowInTimeZone, getOpenStatus } from '../utils/hours';

function getPriceRange(prices: string[]): string {
  const numeric = prices
    .map((raw) => Number(raw.replace(/[^\d.]/g, '')))
    .filter((value) => Number.isFinite(value) && value > 0);
  if (numeric.length === 0) return prices[0] ?? '';
  const min = Math.min(...numeric);
  const max = Math.max(...numeric);
  const symbol = prices[0]?.match(/^[^\d\s]+/)?.[0] ?? '';
  return min === max ? `${symbol}${min}` : `${symbol}${min} – ${symbol}${max}`;
}

export function HomePage() {
  const status = getOpenStatus(cafe.hours, cafe.timeZone);
  const cafeNow = getNowInTimeZone(cafe.timeZone);
  const favourites = getHouseFavourites();

  // Three distinct photos across Inside, Food and drink, and Outside (no duplicates on Home)
  const galleryStrip = [
    cafe.galleryGroups[0]?.photos[2], // inside-tables
    cafe.galleryGroups[1]?.photos[3], // food-sourdough
    cafe.galleryGroups[2]?.photos[0], // outside-street
  ].filter((photo): photo is NonNullable<typeof photo> => Boolean(photo));

  const heroSecondaryPhoto = cafe.galleryGroups[1]?.photos[5]; // food-iced-tall (unused elsewhere on Home)
  const featurePhoto = cafe.galleryGroups[1]?.photos[0]; // food-cups-circle (slate stoneware cups)

  const dailyRhythm = [
    { time: '8am', title: 'Doors open and morning bake', detail: 'Espresso, croissants, and cardamom knots warm from the oven.' },
    { time: '10:30am', title: 'Filter bar and small plates', detail: 'Hand-poured single-origin coffee alongside sourdough plates.' },
    { time: '4pm', title: 'Quiet afternoon hours', detail: 'Soft pace at the long oak tables until evening close.' },
  ];

  const practicalItems = [
    { title: 'Wi-Fi and laptops', detail: 'Free Wi-Fi and sockets along the back bench; front window seats stay laptop-free on weekends.' },
    { title: 'Groups and bookings', detail: 'Request tables for up to 8 online via WhatsApp, or call ahead for groups up to 20.' },
    { title: 'Pets and parking', detail: 'Dogs on a lead welcome outdoors; street and two-wheeler parking off 12th Main.' },
    { title: 'Payments', detail: 'UPI, debit and credit cards, and cash accepted at the counter.' },
  ];

  return (
    <>
      <PageMeta
        title={`${cafe.name} — Neighbourhood cafe`}
        description={`Opening hours, house favourites, menu, directions, and table booking for ${cafe.name}.`}
      />

      {/* Band 1: Modern asymmetric split hero with full-height photo diptych */}
      <section className="hero-editorial">
        <div className="hero-editorial-grid">
          <div className="hero-editorial-copy">
            <div className="hero-copy-top motion-enter-up">
              <p className="hero-meta-line tabular">
                {cafe.cityPlaceholder} · {status.today.day}, {status.todayHours}
                {status.confirmed ? ` · ${status.label}` : ''}
              </p>
              <h1 className="hero-title">{cafe.headline}</h1>
              <p className="home-tagline">{cafe.tagline}</p>
              <div className="actions-row">
                <Link to="/menu" className="btn btn-primary">
                  See the menu
                </Link>
                <Link to="/contact#book" className="btn btn-secondary">
                  Book a table
                </Link>
              </div>
            </div>

            <div className="hero-facts-bar">
              <div className="hero-fact-cell">
                <span className="fact-block-label">Today</span>
                <span className="hero-fact-value tabular">{status.todayHours}</span>
              </div>
              <div className="hero-fact-cell">
                <span className="fact-block-label">Location</span>
                <span className="hero-fact-value">12th Main, Indiranagar</span>
              </div>
              <div className="hero-fact-cell">
                <span className="fact-block-label">Directions</span>
                {cafe.mapsUrl ? (
                  <a
                    href={cafe.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hero-fact-link"
                  >
                    <span>Google Maps</span>
                    <ArrowUpRight size={14} weight="regular" aria-hidden="true" />
                  </a>
                ) : (
                  <Link to="/contact#directions" className="hero-fact-link">
                    Get directions
                  </Link>
                )}
              </div>
            </div>
          </div>

          <div className="hero-diptych motion-enter-photo">
            <img
              src={cafe.heroImage.src}
              alt={cafe.heroImage.alt}
              width={cafe.heroImage.width}
              height={cafe.heroImage.height}
              className="hero-diptych-main"
              fetchPriority="high"
            />
            {heroSecondaryPhoto && (
              <img
                src={heroSecondaryPhoto.src}
                alt={heroSecondaryPhoto.alt}
                width={heroSecondaryPhoto.width}
                height={heroSecondaryPhoto.height}
                className="hero-diptych-side"
                fetchPriority="high"
              />
            )}
          </div>
        </div>
      </section>

      {/* Band 2: Warm Oat — three house favourites */}
      <section className="section band-oat" aria-labelledby="favourites-heading">
        <div className="container">
          <div className="section-heading-row">
            <h2 id="favourites-heading">House favourites</h2>
            <Link to="/menu" className="btn-text">
              View the full menu
            </Link>
          </div>

          <div className="favourites-grid">
            {favourites.map((item, index) => (
              <Reveal key={item.id} delay={index * 70}>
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
                    />
                  </Link>
                  <figcaption>
                    <span className="tag-favourite">House favourite</span>
                    <div className="favourite-meta-row favourite-meta-oat">
                      <Link to={`/menu#${item.categoryId}`} className="favourite-name-link">
                        {item.name}
                      </Link>
                      <span className="favourite-price tabular">{item.price}</span>
                    </div>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Band 3: Paper — On the menu preview */}
      <section className="section" aria-labelledby="menu-preview-heading">
        <div className="container home-menu-grid">
          <div className="home-menu-intro">
            <h2 id="menu-preview-heading">On the menu</h2>
            <p className="home-menu-lead">
              Short seasonal sections printed on one card. Prices shown in Indian rupees, inclusive of tax.
            </p>
            <div>
              <Link to="/menu" className="btn btn-secondary">
                Open the menu
              </Link>
            </div>
          </div>

          <ul className="home-menu-list">
            {cafe.menu.map((category) => {
              const range = getPriceRange(category.items.map((item) => item.price));
              const sampleNames = category.items
                .slice(0, 3)
                .map((item) => item.name)
                .join(', ');
              return (
                <li key={category.id} className="home-menu-item">
                  <Link to={`/menu#${category.id}`} className="home-menu-row-link">
                    <span className="home-menu-row-main">
                      <span className="home-menu-cat-name">{category.title}</span>
                      <span className="home-menu-sample">{sampleNames}</span>
                    </span>
                    <span className="home-menu-row-right tabular">
                      <span className="home-menu-range">{range}</span>
                      <ArrowRight size={16} weight="regular" aria-hidden="true" />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Band 4: Deep Slate blue — Daily rhythm & craft moment */}
      <section className="section band-slate-deep surface-espresso" aria-labelledby="rhythm-heading">
        <div className="container home-rhythm-grid">
          <div className="home-rhythm-copy">
            <h2 id="rhythm-heading" className="on-dark-heading">
              Small batches, calm pace from morning to close.
            </h2>
            <p className="on-dark-body">
              Coffee is roasted once a week in small lots, and every croissant and country loaf is baked on site before the doors open.
            </p>

            <ul className="rhythm-list">
              {dailyRhythm.map((slot, index) => (
                <li key={slot.time} className="rhythm-row-wrap">
                  <Reveal delay={index * 65}>
                    <div className="rhythm-row">
                      <span className="rhythm-time tabular">{slot.time}</span>
                      <span className="rhythm-content">
                        <span className="rhythm-title">{slot.title}</span>
                        <span className="rhythm-detail">{slot.detail}</span>
                      </span>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>

            <div className="actions-row" style={{ marginTop: 'var(--space-28)' }}>
              <Link to="/contact#book" className="btn btn-amber">
                Book a table
              </Link>
              <Link to="/about" className="footer-link">
                Read our story
              </Link>
            </div>
          </div>

          {featurePhoto && (
            <Reveal variant="photo" delay={100}>
              <figure className="home-rhythm-media">
                <img
                  src={featurePhoto.src}
                  alt={featurePhoto.alt}
                  width={featurePhoto.width}
                  height={featurePhoto.height}
                  className="home-rhythm-photo"
                  loading="lazy"
                />
              </figure>
            </Reveal>
          )}
        </div>
      </section>

      {/* Band 5: Paper — About the cafe & people */}
      <section className="section" aria-labelledby="about-note-heading">
        <div className="container">
          <div className="home-about-grid">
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
            />
            <div className="home-about-body">
              <h2 id="about-note-heading">About the cafe</h2>
              <p>{cafe.aboutPreview.text}</p>
              {cafe.about.founders && cafe.about.founders.length > 0 && (
                <ul className="home-founders-inline">
                  {cafe.about.founders.map((person) => (
                    <li key={person.name} className="home-founder-line">
                      <span className="home-founder-name">{person.name}</span>
                      <span className="home-founder-role">{person.role}</span>
                    </li>
                  ))}
                </ul>
              )}
              <div>
                <Link to="/about" className="btn-text">
                  Read our story
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Band 6: Soft Sage — Before you visit (Wi-Fi, groups, pets, payments) */}
      <section className="section band-sage" aria-labelledby="visit-info-heading">
        <div className="container">
          <div className="section-heading-row">
            <h2 id="visit-info-heading">Before you visit</h2>
            <Link to="/contact#questions" className="btn-text">
              See common questions
            </Link>
          </div>

          <dl className="home-practical-grid">
            {practicalItems.map((item) => (
              <div key={item.title} className="home-practical-item">
                <dt className="home-practical-term">{item.title}</dt>
                <dd className="home-practical-detail">{item.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Band 7: Paper — Inside and outside 3-photo strip */}
      <section className="section" aria-labelledby="gallery-strip-heading">
        <div className="container">
          <div className="section-heading-row">
            <h2 id="gallery-strip-heading">Inside and outside</h2>
            <Link to="/gallery" className="btn-text">
              See the gallery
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
                <img
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  className="home-strip-image"
                  loading="lazy"
                />
                <span className="home-strip-caption">{photo.caption}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Band 8: Warm Oat — Hours snapshot & directions */}
      <section className="section band-oat" aria-labelledby="hours-snapshot-heading">
        <div className="container home-hours-grid">
          <div className="home-hours-left">
            <h2 id="hours-snapshot-heading">Plan your visit</h2>
            <p className="home-hours-address">{cafe.address}</p>
            <p className="field-hint">{cafe.cityPlaceholder}</p>
            <div className="actions-row" style={{ marginTop: 'var(--space-28)' }}>
              <Link to="/contact#book" className="btn btn-primary">
                Book a table
              </Link>
              {cafe.mapsUrl ? (
                <a
                  href={cafe.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  <span>Get directions</span>
                  <ArrowUpRight size={15} weight="regular" aria-hidden="true" />
                </a>
              ) : (
                <Link to="/contact#directions" className="btn btn-secondary">
                  Get directions
                </Link>
              )}
            </div>
          </div>

          <ul className="home-hours-ledger">
            {cafe.hours.map((entry) => {
              const isToday = entry.dayIndex === cafeNow.dayIndex;
              return (
                <li
                  key={entry.day}
                  className={`home-hours-row${isToday ? ' is-today' : ''}`}
                >
                  <span>
                    {entry.day}
                    {isToday && <span className="hours-today-mark"> · Today</span>}
                  </span>
                  <span className="tabular">{formatDayHours(entry)}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
}
