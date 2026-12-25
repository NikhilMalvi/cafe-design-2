import { Link } from 'react-router-dom';
import { PageMeta } from '../components/PageMeta';
import { Reveal } from '../components/Reveal';
import { cafe } from '../data/cafe';

export function AboutPage() {
  const firstStory = cafe.about.storyBlocks[0];
  const secondStory = cafe.about.storyBlocks[1];
  const extraStories = cafe.about.storyBlocks.slice(2);

  // Craft photographs paired with each founder (distinct from the story blocks above)
  const founderPhotos = [
    cafe.galleryGroups[1]?.photos[1], // fav-pourover (coffee bar & roasting)
    cafe.galleryGroups[1]?.photos[3], // food-sourdough (bakery & kitchen)
  ];

  return (
    <>
      <PageMeta
        title={`About — ${cafe.name}`}
        description={`Our story, who runs ${cafe.name}, and what makes the cafe different.`}
      />

      {/* Same calm page-intro hero as Menu, Gallery, and Contact */}
      <section className="page-intro">
        <div className="container">
          <h1>About</h1>
          <p className="page-intro-lead">{cafe.about.intro}</p>
        </div>
      </section>

      {/* Section 1: Paper — full-width photo + bottom offset editorial caption */}
      {firstStory && (
        <section className="section-divider about-wide-story" id="story">
          <div className="container">
            <figure className="about-chapter-figure motion-enter-photo">
              <img
                src={firstStory.photo.src}
                alt={firstStory.photo.alt}
                width={firstStory.photo.width}
                height={firstStory.photo.height}
                className="about-chapter-image"
                fetchPriority="high"
              />
            </figure>
            <div className="about-chapter-row">
              <h2>{firstStory.heading}</h2>
              <p className="about-chapter-body">{firstStory.body}</p>
            </div>
          </div>
        </section>
      )}

      {/* Section 2: Warm Oat — side-by-side split (copy left, room photo right) */}
      {secondStory && (
        <section className="section band-oat">
          <div className="container about-split-story">
            <div className="about-split-copy">
              <h2>{secondStory.heading}</h2>
              <p>{secondStory.body}</p>
            </div>
            <figure className="about-split-media">
              <img
                src={secondStory.photo.src}
                alt={secondStory.photo.alt}
                width={secondStory.photo.width}
                height={secondStory.photo.height}
                className="about-split-photo"
                loading="lazy"
              />
            </figure>
          </div>
        </section>
      )}

      {/* Optional extra story blocks if added later */}
      {extraStories.map((block) => (
        <section key={block.id} className="section section-divider">
          <div className="container about-chapter">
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
              <h2>{block.heading}</h2>
              <p className="about-chapter-body">{block.body}</p>
            </div>
          </div>
        </section>
      ))}

      {/* Section 3: Paper — Who runs the cafe (2-col founder & craft pairings) */}
      <section className="section" id="people" aria-labelledby="people-heading">
        <div className="container">
          <div className="about-people-header">
            <h2 id="people-heading">Who runs the cafe</h2>
            <p className="about-people-lead">{cafe.about.people}</p>
          </div>

          {cafe.about.founders && cafe.about.founders.length > 0 && (
            <div className="about-founders-editorial">
              {cafe.about.founders.map((person, index) => {
                const craftPhoto = founderPhotos[index];
                return (
                  <Reveal key={person.name} delay={index * 90}>
                    <article className="about-founder-item">
                      {craftPhoto && (
                        <img
                          src={craftPhoto.src}
                          alt={craftPhoto.alt}
                          width={craftPhoto.width}
                          height={craftPhoto.height}
                          className="about-founder-photo"
                          loading="lazy"
                        />
                      )}
                      <div className="about-founder-meta">
                        <h3>{person.name}</h3>
                        <span className="founder-role">{person.role}</span>
                      </div>
                      <p className="founder-note">{person.note}</p>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Section 4: Deep Slate — What makes it special (dark horizontal ledger) */}
      <section
        className="section band-slate-deep surface-espresso"
        id="special"
        aria-labelledby="special-heading"
      >
        <div className="container about-special-grid">
          <div className="about-special-intro">
            <h2 id="special-heading" className="on-dark-heading">
              What makes it special
            </h2>
            <p className="on-dark-body">{cafe.about.special}</p>
          </div>

          {cafe.about.highlights && cafe.about.highlights.length > 0 && (
            <dl className="about-special-list">
              {cafe.about.highlights.map((item) => (
                <div key={item.title} className="about-special-row">
                  <dt className="about-special-term">{item.title}</dt>
                  <dd className="about-special-desc">{item.detail}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </section>

      {/* Section 5: Soft Sage — horizontal 4-column timeline */}
      {cafe.about.timeline.length > 0 && (
        <section className="section band-sage" id="timeline" aria-labelledby="timeline-heading">
          <div className="container">
            <div className="section-heading-row">
              <h2 id="timeline-heading">Timeline</h2>
            </div>
            <ol className="timeline-horizontal">
              {cafe.about.timeline.map((entry, index) => (
                <li key={`${entry.date}-${entry.text}`}>
                  <Reveal delay={index * 70}>
                    <div className="timeline-h-item">
                      <span className="timeline-h-year tabular">{entry.date}</span>
                      <span className="timeline-h-text">{entry.text}</span>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* Section 6: Paper — calm closing invitation */}
      <section className="section">
        <div className="container about-closing">
          <p className="about-closing-line">
            See what is pouring today, or send us a message before you visit.
          </p>
          <div className="actions-row">
            <Link to="/menu" className="btn btn-primary">
              See the menu
            </Link>
            <Link to="/contact#book" className="btn btn-secondary">
              Send a message
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
