import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CaretLeft, CaretRight, X } from '@phosphor-icons/react';
import { PageMeta } from '../components/PageMeta';
import { Reveal } from '../components/Reveal';
import { cafe, getGalleryPhotos } from '../data/cafe';

type GalleryFilter = 'all' | 'inside' | 'food-and-drink' | 'outside';

export function GalleryPage() {
  const allPhotos = useMemo(() => getGalleryPhotos(), []);
  const [filter, setFilter] = useState<GalleryFilter>('all');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const lastPhotoIdRef = useRef<string | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lightboxRef = useRef<HTMLDivElement>(null);

  const visibleGroups = useMemo(
    () =>
      filter === 'all'
        ? cafe.galleryGroups
        : cafe.galleryGroups.filter((group) => group.id === filter),
    [filter],
  );

  const visiblePhotos = useMemo(
    () => visibleGroups.flatMap((group) => group.photos),
    [visibleGroups],
  );

  const filterTabs: Array<{ id: GalleryFilter; label: string; count: number }> = useMemo(
    () => [
      { id: 'all', label: 'All', count: allPhotos.length },
      ...cafe.galleryGroups.map((group) => ({
        id: group.id,
        label: group.title,
        count: group.photos.length,
      })),
    ],
    [allPhotos.length],
  );

  const isOpen = activeIndex !== null;
  const activePhoto = activeIndex !== null ? visiblePhotos[activeIndex] ?? null : null;

  const closeLightbox = useCallback(() => {
    setActiveIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setActiveIndex((current) =>
      current === null || visiblePhotos.length === 0
        ? null
        : (current - 1 + visiblePhotos.length) % visiblePhotos.length,
    );
  }, [visiblePhotos.length]);

  const showNext = useCallback(() => {
    setActiveIndex((current) =>
      current === null || visiblePhotos.length === 0
        ? null
        : (current + 1) % visiblePhotos.length,
    );
  }, [visiblePhotos.length]);

  useEffect(() => {
    if (!isOpen) {
      document.body.style.overflow = '';
      if (lastPhotoIdRef.current) {
        const target = triggerRefs.current[lastPhotoIdRef.current];
        lastPhotoIdRef.current = null;
        window.setTimeout(() => target?.focus(), 10);
      }
      return;
    }

    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => closeButtonRef.current?.focus(), 20);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeLightbox();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        showPrev();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        showNext();
      } else if (event.key === 'Tab' && lightboxRef.current) {
        const focusable = lightboxRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled])',
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, closeLightbox, showPrev, showNext]);

  const handleFilterChange = (next: GalleryFilter) => {
    setFilter(next);
    setActiveIndex(null);
  };

  const openPhoto = (photoId: string) => {
    const index = visiblePhotos.findIndex((p) => p.id === photoId);
    if (index === -1) return;
    lastPhotoIdRef.current = photoId;
    setActiveIndex(index);
  };

  return (
    <>
      <PageMeta
        title={`Gallery — ${cafe.name}`}
        description={`Photographs of the room, food and drink, and outside seating at ${cafe.name}.`}
      />

      <section className="page-intro">
        <div className="container">
          <h1>Gallery</h1>
          <p className="page-intro-lead">{cafe.galleryNotice}</p>

          <div className="tab-bar gallery-filter-bar" role="tablist" aria-label="Filter gallery photos">
            {filterTabs.map((tab) => {
              const isSelected = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`tab-button${isSelected ? ' is-active' : ''}`}
                  onClick={() => handleFilterChange(tab.id)}
                >
                  <span>{tab.label}</span>
                  <span className="tab-count mono">{tab.count}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <div key={filter} className="container page-bottom-space motion-enter-up">
        {visibleGroups.map((group) => (
          <section
            key={group.id}
            className="gallery-group"
            aria-labelledby={`gallery-${group.id}`}
          >
            <div className="gallery-group-header">
              <h2 id={`gallery-${group.id}`}>{group.title}</h2>
              <span className="gallery-group-count mono">
                {group.photos.length} {group.photos.length === 1 ? 'photo' : 'photos'}
              </span>
            </div>

            <div className="gallery-grid">
              {group.photos.map((photo, index) => {
                const tileInner = (
                  <button
                    ref={(el) => {
                      triggerRefs.current[photo.id] = el;
                    }}
                    type="button"
                    className="gallery-button"
                    onClick={() => openPhoto(photo.id)}
                    aria-label={`Open larger view: ${photo.caption}`}
                  >
                    <span className="gallery-media-frame">
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        width={photo.width}
                        height={photo.height}
                        style={{ aspectRatio: photo.displayRatio }}
                        loading="lazy"
                        decoding="async"
                      />
                    </span>
                    <span className="gallery-caption">{photo.caption}</span>
                  </button>
                );

                return (
                  <div
                    key={photo.id}
                    className={`gallery-tile ${photo.spanClass}${photo.rowClass ? ` ${photo.rowClass}` : ''}${photo.mobileWide ? ' mobile-wide' : ''}`}
                  >
                    {group.id === 'food-and-drink' && filter === 'all' ? (
                      <Reveal delay={Math.min(index, 5) * 45}>
                        {tileInner}
                      </Reveal>
                    ) : (
                      tileInner
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>

      {/* Lightbox modal with bottom thumbnail strip */}
      <div
        ref={lightboxRef}
        className={`lightbox${isOpen ? ' is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label={activePhoto ? `Photo viewer: ${activePhoto.caption}` : 'Photo viewer'}
        aria-hidden={!isOpen}
        data-lenis-prevent
      >
        <div className="lightbox-top">
          <span className="lightbox-counter mono">
            {activeIndex !== null ? `${activeIndex + 1} / ${visiblePhotos.length}` : ''}
          </span>
          <button
            ref={closeButtonRef}
            type="button"
            className="lightbox-btn"
            onClick={closeLightbox}
            aria-label="Close photo view"
          >
            <X size={16} weight="regular" aria-hidden="true" />
            <span>Close</span>
          </button>
        </div>

        <div className="lightbox-stage">
          {activePhoto && (
            <img
              src={activePhoto.src}
              alt={activePhoto.alt}
              width={activePhoto.width}
              height={activePhoto.height}
              className="lightbox-image"
            />
          )}
        </div>

        <div className="lightbox-footer">
          <div className="lightbox-bottom">
            <p className="lightbox-caption">{activePhoto?.caption ?? ''}</p>
            <div className="lightbox-controls">
              <button
                type="button"
                className="lightbox-btn"
                onClick={showPrev}
                aria-label="Previous photo"
              >
                <CaretLeft size={16} weight="regular" aria-hidden="true" />
                <span>Previous</span>
              </button>
              <button
                type="button"
                className="lightbox-btn"
                onClick={showNext}
                aria-label="Next photo"
              >
                <span>Next</span>
                <CaretRight size={16} weight="regular" aria-hidden="true" />
              </button>
            </div>
          </div>

          {visiblePhotos.length > 1 && (
            <div className="lightbox-thumbs" aria-label="Choose a photo">
              {visiblePhotos.map((thumb, idx) => (
                <button
                  key={thumb.id}
                  type="button"
                  className={`lightbox-thumb${idx === activeIndex ? ' is-active' : ''}`}
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View ${thumb.caption}`}
                  aria-current={idx === activeIndex ? 'true' : undefined}
                >
                  <img
                    src={thumb.src}
                    alt=""
                    width={thumb.width}
                    height={thumb.height}
                    loading="lazy"
                    decoding="async"
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
