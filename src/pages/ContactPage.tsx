import { useEffect, useState, type FormEvent, type RefObject } from 'react';
import { ArrowDown, ArrowUpRight, InstagramLogo, Plus } from '@phosphor-icons/react';
import { PageMeta } from '../components/PageMeta';
import { Reveal } from '../components/Reveal';
import { cafe } from '../data/cafe';
import {
  buildWhatsAppUrl,
  formatDayHours,
  getNowInTimeZone,
  getOpenStatus,
} from '../utils/hours';

interface ContactPageProps {
  bookingRef: RefObject<HTMLElement | null>;
}

interface ContactFormState {
  name: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
}

type ContactErrors = Partial<Record<keyof ContactFormState, string>>;

interface SubmissionResult {
  formattedMessage: string;
  whatsappUrl: string | null;
  mailtoUrl: string | null;
}

const TOPICS = [
  'General question',
  'Group seating or event',
  'Catering or private hire',
  'Coffee beans and wholesale',
  'Feedback',
] as const;

export function ContactPage({ bookingRef }: ContactPageProps) {
  const cafeNow = getNowInTimeZone(cafe.timeZone);
  const status = getOpenStatus(cafe.hours, cafe.timeZone);
  const [form, setForm] = useState<ContactFormState>({
    name: '',
    email: '',
    phone: '',
    topic: TOPICS[0],
    message: '',
  });
  const [errors, setErrors] = useState<ContactErrors>({});
  const [submission, setSubmission] = useState<SubmissionResult | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [mapsNotice, setMapsNotice] = useState(false);

  useEffect(() => {
    setMapsNotice(false);
  }, []);

  const updateField = <K extends keyof ContactFormState>(field: K, value: string) => {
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

  const validate = (): ContactErrors => {
    const next: ContactErrors = {};

    if (!form.name.trim()) {
      next.name = 'Enter your name.';
    } else if (form.name.trim().length < 2) {
      next.name = 'Enter at least 2 characters for your name.';
    }

    const emailTrimmed = form.email.trim();
    if (!emailTrimmed) {
      next.email = 'Enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
      next.email = 'Enter a valid email address.';
    }

    const phoneTrimmed = form.phone.trim();
    if (phoneTrimmed && phoneTrimmed.replace(/\D/g, '').length < 7) {
      next.phone = 'Enter a valid phone number with at least 7 digits.';
    }

    if (!form.message.trim()) {
      next.message = 'Write a short message.';
    } else if (form.message.trim().length < 10) {
      next.message = 'Add at least 10 characters so we can help.';
    }

    return next;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const foundErrors = validate();
    setErrors(foundErrors);

    const firstErrorField = (Object.keys(foundErrors) as Array<keyof ContactFormState>)[0];
    if (firstErrorField) {
      const inputEl = document.getElementById(`contact-${firstErrorField}`);
      inputEl?.focus();
      return;
    }

    const lines = [
      `Hello ${cafe.name},`,
      `Topic: ${form.topic}`,
      `Name: ${form.name.trim()}`,
      `Email: ${form.email.trim()}`,
      ...(form.phone.trim() ? [`Phone: ${form.phone.trim()}`] : []),
      '',
      form.message.trim(),
    ];
    const formattedMessage = lines.join('\n');

    const whatsappUrl = cafe.whatsappNumber
      ? buildWhatsAppUrl(cafe.whatsappNumber, formattedMessage)
      : null;
    const mailtoUrl = cafe.email
      ? `mailto:${cafe.email}?subject=${encodeURIComponent(`${form.topic} — ${form.name.trim()}`)}&body=${encodeURIComponent(formattedMessage)}`
      : null;

    setSubmission({ formattedMessage, whatsappUrl, mailtoUrl });
    if (whatsappUrl) {
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <>
      <PageMeta
        title={`Contact — ${cafe.name}`}
        description={`Opening hours, address, directions, contact form, and direct details for ${cafe.name}.`}
      />

      {/* Editorial masthead with live status & jump to contact form */}
      <section className="contact-masthead">
        <div className="container">
          <div className="contact-masthead-grid">
            <div>
              <h1>Contact</h1>
              <p className="page-intro-lead">
                Hours, directions, and a quick way to get in touch.
              </p>
            </div>

            <div className="contact-status-strip">
              <p className="contact-status-label tabular">
                {status.today.day}, {status.todayHours}
                {status.confirmed ? ` · ${status.label}` : ''}
              </p>
              <a href="#book" className="btn-text">
                <span>Send a message</span>
                <ArrowDown size={15} weight="regular" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="container" style={{ paddingBottom: 'var(--section-gap)' }}>
        {/* 1. Compressed horizontal 7-day opening hours strip */}
        <section className="contact-hours-compact" id="hours" aria-labelledby="hours-heading">
          <div className="hours-compact-top">
            <h2 id="hours-heading" className="hours-compact-title">
              Opening hours
            </h2>
            <p className="hours-compact-tz">
              {cafeNow.usingCafeTimeZone ? cafe.cityPlaceholder : cafe.timeZonePlaceholder}
            </p>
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
                    {isToday && <span className="hours-strip-today">Today</span>}
                  </span>
                  <span className="hours-strip-time tabular">{formatDayHours(entry)}</span>
                </li>
              );
            })}
          </ul>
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

          <Reveal variant="photo">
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
          </Reveal>
        </section>

        {/* 3. General Contact form (keeps id="book" so existing nav links land here cleanly) */}
        <section
          ref={bookingRef}
          className="contact-booking-band booking-section"
          id="book"
          aria-labelledby="contact-form-heading"
        >
          <div className="booking-folio">
            <div className="booking-folio-intro">
              <h2 id="contact-form-heading">Send a message</h2>
              <p className="contact-subcopy">
                Ask about group seating, private events, beans, or anything else. We reply during opening hours on WhatsApp or by email.
              </p>
            </div>

            <div className="booking-folio-main">
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <div className="form-grid-two">
                  <div className="field">
                    <label htmlFor="contact-name" className="field-label">
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={form.name}
                      onChange={(e) => updateField('name', e.target.value)}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      className="field-input"
                    />
                    {errors.name && (
                      <span id="contact-name-error" className="field-error" role="alert">
                        {errors.name}
                      </span>
                    )}
                  </div>

                  <div className="field">
                    <label htmlFor="contact-email" className="field-label">
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={form.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      className="field-input"
                    />
                    {errors.email && (
                      <span id="contact-email-error" className="field-error" role="alert">
                        {errors.email}
                      </span>
                    )}
                  </div>
                </div>

                <div className="form-grid-two">
                  <div className="field">
                    <label htmlFor="contact-phone" className="field-label">
                      Phone (optional)
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      value={form.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                      className="field-input tabular"
                    />
                    {errors.phone && (
                      <span id="contact-phone-error" className="field-error" role="alert">
                        {errors.phone}
                      </span>
                    )}
                  </div>

                  <div className="field">
                    <label htmlFor="contact-topic" className="field-label">
                      Topic
                    </label>
                    <select
                      id="contact-topic"
                      name="topic"
                      value={form.topic}
                      onChange={(e) => updateField('topic', e.target.value)}
                      className="field-input"
                    >
                      {TOPICS.map((topic) => (
                        <option key={topic} value={topic}>
                          {topic}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="contact-message" className="field-label">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) => updateField('message', e.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    className="field-input field-textarea"
                  />
                  {errors.message && (
                    <span id="contact-message-error" className="field-error" role="alert">
                      {errors.message}
                    </span>
                  )}
                </div>

                <div>
                  <button type="submit" className="btn btn-primary btn-lg">
                    Send message
                  </button>
                </div>
              </form>

              {submission && (
                <div
                  className="booking-confirmation motion-enter-up"
                  role="status"
                  aria-live="polite"
                  style={{ marginTop: 'var(--space-28)' }}
                >
                  <h3>Message ready</h3>
                  <p>
                    Send your message via WhatsApp or email below. We will reply once the cafe receives it.
                  </p>
                  <pre className="booking-message-preview">{submission.formattedMessage}</pre>
                  <div className="actions-row">
                    {submission.whatsappUrl && (
                      <a
                        href={submission.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary"
                      >
                        <span>Open WhatsApp</span>
                        <ArrowUpRight size={16} weight="regular" aria-hidden="true" />
                      </a>
                    )}
                    {submission.mailtoUrl && (
                      <a href={submission.mailtoUrl} className="btn btn-secondary">
                        Send by email
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* 4. Common questions */}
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

        {/* 5. Direct contact */}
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
