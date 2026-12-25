import { Link } from 'react-router-dom';
import { PageMeta } from '../components/PageMeta';
import { cafe } from '../data/cafe';

export function AboutPage() {
  return (
    <>
      <PageMeta
        title={`About — ${cafe.name}`}
        description={`Our story, who runs ${cafe.name}, and what makes the cafe different.`}
      />

      {/* Modern asymmetric editorial masthead */}
      <section className="about-masthead">
        <div className="container">
          <div className="about-masthead-grid">
            <div className="about-masthead-copy">
              <h1>About</h1>
              <p className="about-lead">{cafe.about.intro}</p>
              <nav className="about-jump-nav" aria-label="On this page">
                <a href="#story" className="about-jump-link">
                  Story
                </a>
                <a href="#people" className="about-jump-link">
                  People
                </a>
                <a href="#special" className="about-jump-link">
                  Approach
                </a>
                {cafe.about.timeline.length > 0 && (
                  <a href="#timeline" className="about-jump-link">
                    Timeline
                  </a>
                )}
              </nav>
            </div>

            <div className="about-masthead-media">
              <img
                src={cafe.about.leadPhoto.src}
                alt={cafe.about.leadPhoto.alt}
                width={cafe.about.leadPhoto.width}
                height={cafe.about.leadPhoto.height}
                className="about-lead-photo"
                style={
                  cafe.about.leadPhoto.objectPosition
                    ? { objectPosition: cafe.about.leadPhoto.objectPosition }
                    : undefined
                }
                fetchPriority="high"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Story chapters — wide photos interleaved with editorial offset reading rows */}
      <section className="section-divider" id="story" aria-label="Our story">
        <div className="container about-chapters">
          {cafe.about.storyBlocks.map((block) => (
            <article key={block.id} className="about-chapter">
              <figure className="about-chapter-figure">
                <img
                  src={block.photo.src}
                  alt={block.photo.alt}
                  width={block.photo.width}
                  height={block.photo.height}
                  className="about-chapter-image"
                  loading="lazy"
                />
              </figure>
              <div className="about-chapter-row">
                <div className="about-chapter-title">
                  <h2>{block.heading}</h2>
                </div>
                <p className="about-chapter-body">{block.body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* White folio sheet — Who runs the cafe & What makes it special */}
      <section className="about-folio-band" aria-label="People and approach">
        <div className="container">
          <div className="about-folio">
            {/* Who runs the cafe */}
            <div className="about-folio-section" id="people">
              <div className="about-folio-heading">
                <h2>Who runs the cafe</h2>
                <p className="about-folio-summary">{cafe.about.people}</p>
              </div>

              {cafe.about.founders && cafe.about.founders.length > 0 && (
                <div className="founders-grid">
                  {cafe.about.founders.map((person) => (
                    <div key={person.name} className="founder-card">
                      <h3>{person.name}</h3>
                      <p className="founder-role">{person.role}</p>
                      <p className="founder-note">{person.note}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* What makes it special */}
            <div className="about-folio-section about-folio-divider" id="special">
              <div className="about-folio-heading">
                <h2>What makes it special</h2>
                <p className="about-folio-summary">{cafe.about.special}</p>
              </div>

              {cafe.about.highlights && cafe.about.highlights.length > 0 && (
                <dl className="highlights-grid">
                  {cafe.about.highlights.map((item) => (
                    <div key={item.title} className="highlight-item">
                      <dt className="highlight-term">{item.title}</dt>
                      <dd className="highlight-desc">{item.detail}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Timeline — modern large-year index, rendered ONLY when real dates exist */}
      {cafe.about.timeline.length > 0 && (
        <section className="section section-divider" id="timeline" aria-labelledby="timeline-heading">
          <div className="container">
            <div className="section-heading-row">
              <h2 id="timeline-heading">Timeline</h2>
            </div>
            <ol className="timeline-modern">
              {cafe.about.timeline.map((entry) => (
                <li key={`${entry.date}-${entry.text}`} className="timeline-modern-row">
                  <span className="timeline-modern-year tabular">{entry.date}</span>
                  <span className="timeline-modern-text">{entry.text}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* Calm closing CTA on warm Oat band */}
      <section className="section band-oat">
        <div className="container about-closing">
          <p className="about-closing-line">
            See what is pouring today, or hold a table before you come by.
          </p>
          <div className="actions-row">
            <Link to="/menu" className="btn btn-primary">
              See the menu
            </Link>
            <Link to="/contact#book" className="btn btn-secondary">
              Book a table
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
