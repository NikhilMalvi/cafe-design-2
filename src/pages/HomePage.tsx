import { Link } from 'react-router-dom';
import { ArrowUpRight } from '@phosphor-icons/react';
import { PageMeta } from '../components/PageMeta';
import { cafe, getHouseFavourites } from '../data/cafe';
import { getOpenStatus } from '../utils/hours';

export function HomePage() {
  const status = getOpenStatus(cafe.hours, cafe.timeZone);
  const favourites = getHouseFavourites();
  const galleryStrip = [
    cafe.galleryGroups[0]?.photos[2],
    cafe.galleryGroups[1]?.photos[0],
    cafe.galleryGroups[2]?.photos[0],
  ].filter((photo): photo is NonNullable<typeof photo> => Boolean(photo));

  return (
    <>
      <PageMeta
        title={`${cafe.name} — Neighbourhood cafe`}
        description={`Opening hours, house favourites, menu, directions, and table booking for ${cafe.name}.`}
      />

      {/* Edge-to-edge room photograph */}
      <div className="hero-photo-wrap">
        <img
          src={cafe.heroImage.src}
          alt={cafe.heroImage.alt}
          width={cafe.heroImage.width}
          height={cafe.heroImage.height}
          className="hero-photo"
          style={
            cafe.heroImage.objectPosition
              ? { objectPosition: cafe.heroImage.objectPosition }
              : undefined
          }
          fetchPriority="high"
        />
      </div>

      {/* Headline, one-liner, actions | today's hours, address, directions */}
      <section className="section-first">
        <div className="container">
          <div className="home-summary-grid">
            <div>
              <h1>{cafe.headline}</h1>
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

            <div className="home-facts">
              <div>
                <p className="fact-block-label">Today</p>
                <p className="fact-block-value tabular">
                  {status.today.day}, {status.todayHours}
                </p>
                {status.confirmed && <p className="field-hint">{status.label}</p>}
              </div>

              <div>
                <p className="fact-block-label">Address</p>
                <p className="fact-block-value">{cafe.address}</p>
              </div>

              <div>
                {cafe.mapsUrl ? (
                  <a
                    href={cafe.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-text"
                  >
                    <span>Get directions</span>
                    <ArrowUpRight size={16} weight="regular" aria-hidden="true" />
                  </a>
                ) : (
                  <Link to="/contact#directions" className="btn-text">
                    Get directions
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Three house favourites */}
      <section className="section section-divider" aria-labelledby="favourites-heading">
        <div className="container">
          <div className="section-heading-row">
            <h2 id="favourites-heading">House favourites</h2>
            <Link to="/menu" className="btn-text">
              View the full menu
            </Link>
          </div>

          <div className="favourites-grid">
            {favourites.map((item) => (
              <figure key={item.id} className="favourite-figure">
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
                  <div className="favourite-meta-row">
                    <Link to={`/menu#${item.categoryId}`} className="favourite-name-link">
                      {item.name}
                    </Link>
                    <span className="favourite-price tabular">{item.price}</span>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Short note about the cafe */}
      <section className="section section-divider" aria-labelledby="about-note-heading">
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
              <div>
                <Link to="/about" className="btn-text">
                  Read our story
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Strip of three photos */}
      <section className="section section-divider" aria-labelledby="gallery-strip-heading">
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
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  className="home-strip-image"
                  loading="lazy"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
