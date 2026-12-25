import { useEffect, useState, type FormEvent, type RefObject } from 'react';
import { ArrowDown, ArrowUpRight, InstagramLogo, Plus } from '@phosphor-icons/react';
import { PageMeta } from '../components/PageMeta';
import { cafe } from '../data/cafe';
import {
  buildWhatsAppUrl,
  formatDayHours,
  formatTimeDisplay,
  getDayForISODate,
  getNowInTimeZone,
  getOpenStatus,
  parseTimeToMinutes,
} from '../utils/hours';

interface ContactPageProps {
  bookingRef: RefObject<HTMLElement | null>;
}

interface BookingFormState {
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
}

type BookingErrors = Partial<Record<keyof BookingFormState, string>>;

interface SubmissionResult {
  message: string;
  whatsappUrl: string | null;
}

export function ContactPage({ bookingRef }: ContactPageProps) {
  const cafeNow = getNowInTimeZone(cafe.timeZone);
  const status = getOpenStatus(cafe.hours, cafe.timeZone);
  const [form, setForm] = useState<BookingFormState>({
    name: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
  });
  const [errors, setErrors] = useState<BookingErrors>({});
  const [submission, setSubmission] = useState<SubmissionResult | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [mapsNotice, setMapsNotice] = useState(false);

  const todayISO = cafeNow.dateISO;

  useEffect(() => {
    setMapsNotice(false);
  }, []);

  const updateField = <K extends keyof BookingFormState>(field: K, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (submission) {
      setSubmission(null);
    }
  };

  const validate = (): BookingErrors => {
    const next: BookingErrors = {};

    if (!form.name.trim()) {
      next.name = 'Enter your name.';
    } else if (form.name.trim().length < 2) {
      next.name = 'Enter at least 2 characters for your name.';
    }

    const phoneDigits = form.phone.replace(/\D/g, '');
    if (!form.phone.trim()) {
      next.phone = 'Enter your phone number.';
    } else if (phoneDigits.length < 7) {
      next.phone = 'Enter a valid phone number with at least 7 digits.';
    }

    if (!form.date) {
      next.date = 'Choose a date for your table.';
    } else if (form.date < todayISO) {
      next.date = 'Choose today or a future date.';
    } else {
      const chosenDay = getDayForISODate(form.date, cafe.hours);
      if (chosenDay?.closed) {
        next.date = `The cafe is closed on ${chosenDay.day}. Choose another day.`;
      }
    }

    if (!form.time) {
      next.time = 'Choose a time for your table.';
    } else {
      const chosenMinutes = parseTimeToMinutes(form.time);
      if (chosenMinutes === null) {
        next.time = 'Enter a valid time.';
      } else if (form.date && form.date >= todayISO) {
        const chosenDay = getDayForISODate(form.date, cafe.hours);
        if (chosenDay && !chosenDay.closed && chosenDay.open && chosenDay.close) {
          const openMinutes = parseTimeToMinutes(chosenDay.open);
          const closeMinutes = parseTimeToMinutes(chosenDay.close);
          if (openMinutes !== null && closeMinutes !== null) {
            if (chosenMinutes < openMinutes || chosenMinutes >= closeMinutes) {
              next.time = `Choose a time within ${chosenDay.day} opening hours (${formatTimeDisplay(chosenDay.open)} – ${formatTimeDisplay(chosenDay.close)}).`;
            }
          }
        }
      }
    }

    const guestTrimmed = form.guests.trim();
    const guestCount = Number(guestTrimmed);
    if (!guestTrimmed) {
      next.guests = 'Enter the number of guests.';
    } else if (!Number.isInteger(guestCount) || guestCount < 1) {
      next.guests = 'Enter a whole number of at least 1 guest.';
    } else if (guestCount > 20) {
      next.guests = 'For groups larger than 20, call or email the cafe directly.';
    }

    return next;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const foundErrors = validate();
    setErrors(foundErrors);

    const firstErrorField = (Object.keys(foundErrors) as Array<keyof BookingFormState>)[0];
    if (firstErrorField) {
      const inputEl = document.getElementById(`booking-${firstErrorField}`);
      inputEl?.focus();
      return;
    }

    const guestCount = Number(form.guests.trim());
    const formattedMessage = [
      `Hello ${cafe.name}, I would like to book a table.`,
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Date: ${form.date}`,
      `Time: ${formatTimeDisplay(form.time)}`,
      `Guests: ${guestCount}`,
    ].join('\n');

    if (cafe.whatsappNumber) {
      const url = buildWhatsAppUrl(cafe.whatsappNumber, formattedMessage);
      setSubmission({ message: formattedMessage, whatsappUrl: url });
      window.open(url, '_blank', 'noopener,noreferrer');
    } else {
      setSubmission({ message: formattedMessage, whatsappUrl: null });
    }
  };

  return (
    <>
      <PageMeta
        title={`Contact and booking — ${cafe.name}`}
        description={`Opening hours, address, directions, table booking, and direct contact details for ${cafe.name}.`}
      />

      {/* Modern concierge masthead with live status & jump-to-booking */}
      <section className="contact-masthead">
        <div className="container">
          <div className="contact-masthead-grid">
            <div>
              <h1>Contact</h1>
              <p className="page-intro-lead">
                Hours, directions, and table booking via WhatsApp.
              </p>
            </div>

            <div className="contact-status-strip">
              <p className="contact-status-label tabular">
                {status.today.day}, {status.todayHours}
                {status.confirmed ? ` · ${status.label}` : ''}
              </p>
              <a href="#book" className="btn-text">
                <span>Book a table</span>
                <ArrowDown size={15} weight="regular" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="container" style={{ paddingBottom: 'var(--section-gap)' }}>
        {/* 1. Hours for each day with today highlighted */}
        <section className="contact-block" id="hours" aria-labelledby="hours-heading">
          <div className="contact-block-heading">
            <h2 id="hours-heading">Opening hours</h2>
            <p className="contact-subcopy">
              {cafeNow.usingCafeTimeZone
                ? `Times shown in ${cafe.cityPlaceholder}.`
                : cafe.timeZonePlaceholder}
            </p>
          </div>

          <div className="hours-sheet">
            <ul className="hours-list">
              {cafe.hours.map((entry) => {
                const isToday = entry.dayIndex === cafeNow.dayIndex;
                return (
                  <li
                    key={entry.day}
                    className={`hours-row${isToday ? ' is-today' : ''}${entry.closed ? ' is-closed' : ''}`}
                    aria-current={isToday ? 'date' : undefined}
                  >
                    <span className="hours-day">
                      <span>{entry.day}</span>
                      {isToday && <span className="hours-today-mark">Today</span>}
                    </span>
                    <span className="hours-time tabular">{formatDayHours(entry)}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* 2. Address with "Get directions" button + street photo */}
        <section className="contact-block" id="directions" aria-labelledby="address-heading">
          <div className="contact-block-heading">
            <h2 id="address-heading">Address</h2>
            <p className="contact-address-large">{cafe.address}</p>
            <div style={{ marginTop: 'var(--space-28)' }}>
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
                <>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setMapsNotice(true)}
                  >
                    Get directions
                  </button>
                  {mapsNotice && (
                    <p className="placeholder-note" role="status">
                      Google Maps link pending confirmation.
                    </p>
                  )}
                </>
              )}
            </div>
          </div>

          <figure className="contact-location-figure">
            <img
              src={cafe.about.locationPhoto.src}
              alt={cafe.about.locationPhoto.alt}
              width={cafe.about.locationPhoto.width}
              height={cafe.about.locationPhoto.height}
              className="contact-location-photo"
              loading="lazy"
            />
            <figcaption className="gallery-caption">{cafe.cityPlaceholder}</figcaption>
          </figure>
        </section>

        {/* 3. Standout booking form folio card */}
        <section
          ref={bookingRef}
          className="contact-booking-band booking-section"
          id="book"
          aria-labelledby="book-heading"
        >
          <div className="booking-folio">
            <div className="booking-folio-intro">
              <h2 id="book-heading">Book a table</h2>
              <p className="contact-subcopy">
                All five fields are required, and times must sit within opening hours. Submitting opens WhatsApp with your message written — your table is confirmed only when the cafe replies.
              </p>
            </div>

            <div className="booking-folio-main">
              <form className="booking-form" onSubmit={handleSubmit} noValidate>
                <div className="form-grid-two">
                  <div className="field">
                    <label htmlFor="booking-name" className="field-label">
                      Name
                    </label>
                    <input
                      id="booking-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={form.name}
                      onChange={(e) => updateField('name', e.target.value)}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'booking-name-error' : undefined}
                      className="field-input"
                    />
                    {errors.name && (
                      <span id="booking-name-error" className="field-error" role="alert">
                        {errors.name}
                      </span>
                    )}
                  </div>

                  <div className="field">
                    <label htmlFor="booking-phone" className="field-label">
                      Phone
                    </label>
                    <input
                      id="booking-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      required
                      value={form.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'booking-phone-error' : undefined}
                      className="field-input tabular"
                    />
                    {errors.phone && (
                      <span id="booking-phone-error" className="field-error" role="alert">
                        {errors.phone}
                      </span>
                    )}
                  </div>
                </div>

                <div className="form-grid-three">
                  <div className="field">
                    <label htmlFor="booking-date" className="field-label">
                      Date
                    </label>
                    <input
                      id="booking-date"
                      name="date"
                      type="date"
                      required
                      min={todayISO}
                      value={form.date}
                      onChange={(e) => updateField('date', e.target.value)}
                      aria-invalid={Boolean(errors.date)}
                      aria-describedby={errors.date ? 'booking-date-error' : undefined}
                      className="field-input tabular"
                    />
                    {errors.date && (
                      <span id="booking-date-error" className="field-error" role="alert">
                        {errors.date}
                      </span>
                    )}
                  </div>

                  <div className="field">
                    <label htmlFor="booking-time" className="field-label">
                      Time
                    </label>
                    <input
                      id="booking-time"
                      name="time"
                      type="time"
                      required
                      value={form.time}
                      onChange={(e) => updateField('time', e.target.value)}
                      aria-invalid={Boolean(errors.time)}
                      aria-describedby={errors.time ? 'booking-time-error' : undefined}
                      className="field-input tabular"
                    />
                    {errors.time && (
                      <span id="booking-time-error" className="field-error" role="alert">
                        {errors.time}
                      </span>
                    )}
                  </div>

                  <div className="field">
                    <label htmlFor="booking-guests" className="field-label">
                      Number of guests
                    </label>
                    <input
                      id="booking-guests"
                      name="guests"
                      type="number"
                      inputMode="numeric"
                      min={1}
                      max={20}
                      step={1}
                      required
                      value={form.guests}
                      onChange={(e) => updateField('guests', e.target.value)}
                      aria-invalid={Boolean(errors.guests)}
                      aria-describedby={errors.guests ? 'booking-guests-error' : undefined}
                      className="field-input tabular"
                    />
                    {errors.guests && (
                      <span id="booking-guests-error" className="field-error" role="alert">
                        {errors.guests}
                      </span>
                    )}
                  </div>
                </div>

                <div>
                  <button type="submit" className="btn btn-primary btn-lg">
                    Request table on WhatsApp
                  </button>
                  {!cafeNow.usingCafeTimeZone && (
                    <p className="field-hint" style={{ marginTop: 'var(--space-14)' }}>
                      Opening-hours checks activate once daily hours are set.
                    </p>
                  )}
                </div>
              </form>

              {submission && (
                <div
                  className="booking-confirmation"
                  role="status"
                  aria-live="polite"
                  style={{ marginTop: 'var(--space-28)' }}
                >
                  <h3>Booking request prepared</h3>
                  <p>
                    Your table is confirmed only when the cafe replies on WhatsApp.
                  </p>
                  <pre className="booking-message-preview">{submission.message}</pre>
                  {submission.whatsappUrl ? (
                    <div>
                      <a
                        href={submission.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary"
                      >
                        <span>Open WhatsApp</span>
                        <ArrowUpRight size={16} weight="regular" aria-hidden="true" />
                      </a>
                    </div>
                  ) : (
                    <p className="placeholder-note" style={{ marginTop: 0 }}>
                      {cafe.whatsappPlaceholder} pending confirmation.
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* 4. Common questions — modern numbered open-and-close rows */}
        {cafe.faqs.length > 0 && (
          <section className="contact-block" id="questions" aria-labelledby="faq-heading">
            <div className="contact-block-heading">
              <h2 id="faq-heading">Common questions</h2>
              <p className="contact-subcopy tabular">
                {cafe.faqs.length} {cafe.faqs.length === 1 ? 'question' : 'questions'}
              </p>
            </div>

            <div className="faq-list">
              {cafe.faqs.map((faq, index) => {
                const isOpen = openFaqIndex === index;
                return (
                  <div key={faq.question} className={`faq-item${isOpen ? ' is-open' : ''}`}>
                    <button
                      type="button"
                      className="faq-trigger"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${index}`}
                      id={`faq-trigger-${index}`}
                      onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                    >
                      <span className="faq-trigger-text">
                        <span>{faq.question}</span>
                      </span>
                      <Plus
                        size={18}
                        weight="regular"
                        className="faq-plus-icon"
                        aria-hidden="true"
                      />
                    </button>
                    <div
                      id={`faq-panel-${index}`}
                      role="region"
                      aria-labelledby={`faq-trigger-${index}`}
                      className="faq-panel"
                    >
                      <div className="faq-panel-inner">
                        <p className="faq-answer">{faq.answer}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* 5. Phone, email and Instagram — modern 3-column directory */}
        <section className="contact-direct-section" id="details" aria-labelledby="details-heading">
          <div className="section-heading-row">
            <h2 id="details-heading">Direct contact</h2>
          </div>

          <div className="direct-grid">
            <div className="direct-card">
              <span className="direct-card-label">Phone</span>
              <div className="direct-card-value tabular">
                {cafe.phone ? (
                  <a href={`tel:${cafe.phone.replace(/\s+/g, '')}`} className="direct-card-link">
                    {cafe.phone}
                  </a>
                ) : (
                  cafe.phonePlaceholder
                )}
              </div>
            </div>

            <div className="direct-card">
              <span className="direct-card-label">Email</span>
              <div className="direct-card-value">
                {cafe.email ? (
                  <a href={`mailto:${cafe.email}`} className="direct-card-link">
                    {cafe.email}
                  </a>
                ) : (
                  cafe.emailPlaceholder
                )}
              </div>
            </div>

            <div className="direct-card">
              <span className="direct-card-label">Instagram</span>
              <div className="direct-card-value">
                {cafe.instagramUrl ? (
                  <a
                    href={cafe.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="direct-card-link"
                  >
                    <InstagramLogo size={18} weight="regular" aria-hidden="true" />
                    <span>{cafe.instagramHandle || 'Follow on Instagram'}</span>
                    <ArrowUpRight size={15} weight="regular" aria-hidden="true" />
                  </a>
                ) : (
                  cafe.instagramPlaceholder
                )}
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
