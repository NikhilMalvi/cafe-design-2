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

      <section className="page-intro">
        <div className="container">
          <h1>About</h1>
          <p className="page-intro-lead">{cafe.about.intro}</p>
        </div>
      </section>

      {/* Short story blocks with photos between them */}
      <section className="section-divider" aria-label="Our story">
        <div className="container about-essay">
          {cafe.about.storyBlocks.map((block) => (
            <article key={block.id} className="about-essay-entry">
              <figure className="about-essay-figure">
                <img
                  src={block.photo.src}
                  alt={block.photo.alt}
                  width={block.photo.width}
                  height={block.photo.height}
                  className="about-essay-image"
                  loading="lazy"
                />
              </figure>
              <div className="about-essay-copy">
                <h2>{block.heading}</h2>
                <p>{block.body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Who runs the cafe & what makes it special */}
      <section className="section section-divider">
        <div className="container">
          <div className="about-split-list">
            <div className="about-detail-col">
              <h2>Who runs the cafe</h2>
              <p>{cafe.about.people}</p>
            </div>
            <div className="about-detail-col">
              <h2>What makes it special</h2>
              <p>{cafe.about.special}</p>
            </div>
          </div>

          <div className="actions-row" style={{ marginTop: 'var(--space-56)' }}>
            <Link to="/menu" className="btn btn-primary">
              See the menu
            </Link>
            <Link to="/contact#book" className="btn btn-secondary">
              Book a table
            </Link>
          </div>
        </div>
      </section>

      {/* Simple timeline — rendered ONLY when real dates are provided */}
      {cafe.about.timeline.length > 0 && (
        <section className="section section-divider" aria-labelledby="timeline-heading">
          <div className="container">
            <h2 id="timeline-heading">Timeline</h2>
            <ol className="timeline-list">
              {cafe.about.timeline.map((entry) => (
                <li key={`${entry.date}-${entry.text}`} className="timeline-row">
                  <span className="timeline-year tabular">{entry.date}</span>
                  <span>{entry.text}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}
    </>
  );
}
