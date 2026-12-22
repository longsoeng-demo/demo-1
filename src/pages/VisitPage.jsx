import { useEffect, useRef, useState } from 'react';
import { AlertCircle, Calendar, Check, Clock, MapPin, X } from 'lucide-react';
import { FIRING_EVENTS, PAVILION_LOCATIONS, TASTING_MENUS } from '../data/studioData';
import { useAccessibleValidation } from '../utils/formAriaSync';
import { closeTopLayer, useModalDialog } from '../utils/topLayer';

function getDefaultBookingDate() {
  const date = new Date();
  date.setDate(date.getDate() + 3);
  return date.toISOString().split('T')[0];
}

function getTodayIso() {
  return new Date().toISOString().split('T')[0];
}

export default function VisitPage() {
  const [activeMenuId, setActiveMenuId] = useState(TASTING_MENUS[1].id);
  const [seatingId, setSeatingId] = useState(TASTING_MENUS[1].id);
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [visitDate, setVisitDate] = useState(getDefaultBookingDate);
  const [guests, setGuests] = useState('2');
  const [notes, setNotes] = useState('');
  const [bookingReceipt, setBookingReceipt] = useState(null);

  const formRef = useRef(null);
  const confirmDialogRef = useRef(null);

  useAccessibleValidation(formRef);
  useModalDialog(confirmDialogRef, Boolean(bookingReceipt), () => setBookingReceipt(null));

  useEffect(() => {
    document.title = 'Tea Pavilion & Studio Visits — KŌBŌ';
  }, []);

  const activeMenu =
    TASTING_MENUS.find((menu) => menu.id === activeMenuId) || TASTING_MENUS[0];
  const selectedSeating =
    TASTING_MENUS.find((menu) => menu.id === seatingId) || TASTING_MENUS[0];
  const estimatedTotal = selectedSeating.pricePerGuest * Number(guests);

  const handleReserveSubmit = (event) => {
    event.preventDefault();
    const form = formRef.current;
    if (!form) return;

    if (!form.checkValidity()) {
      // Trigger native constraint validation & move focus to the first invalid control
      const firstInvalid = form.querySelector(':invalid');
      firstInvalid?.focus();
      form.reportValidity();
      return;
    }

    const code = `KB-TEA-${Math.floor(1000 + Math.random() * 9000)}`;
    setBookingReceipt({
      code,
      name: guestName.trim(),
      email: guestEmail.trim(),
      seating: selectedSeating,
      date: visitDate,
      guests: Number(guests),
      total: estimatedTotal,
      notes: notes.trim(),
    });
  };

  const handleCloseConfirmation = () => {
    closeTopLayer(confirmDialogRef.current).then(() => {
      setBookingReceipt(null);
      setGuestName('');
      setGuestEmail('');
      setNotes('');
      formRef.current?.reset();
      setVisitDate(getDefaultBookingDate());
      setGuests('2');
    });
  };

  return (
    <>
      {/* Pavilion Architectural Header + Hero */}
      <section className="pavilion-hero" aria-labelledby="page-heading">
        <div className="container">
          <div className="page-header__grid">
            <div>
              <span className="eyebrow">
                <span className="eyebrow-dot" aria-hidden="true" /> Higashiyama, Kyoto · 6 Seats
              </span>
              <h1 id="page-heading" tabIndex={-1} className="page-header__title">
                The Tea Pavilion
              </h1>
            </div>
            <p className="page-header__lead">
              A cedar-and-travertine room designed around quiet light and slow pouring. Every cup
              and bowl served at our counter comes directly from the current KŌBŌ firing.
            </p>
          </div>

          <div className="pavilion-hero__frame">
            <img
              src="/images/pavilion-interior.jpg"
              alt="Sunlit Kyoto KŌBŌ tea pavilion interior featuring cedar beams, travertine counter, iron tetsubin kettle, and a glass view to a moss courtyard garden"
              width="1408"
              height="768"
              fetchPriority="high"
            />
          </div>
        </div>
      </section>

      {/* Interactive Seasonal Tasting Menu */}
      <section className="section" aria-labelledby="menu-heading">
        <div className="container tasting-grid">
          <div>
            <span className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" /> Winter Service
            </span>
            <h2 id="menu-heading" className="process-heading">
              Three daily seatings paired with Firing #048 stoneware.
            </h2>

            <div className="tasting-tabs" role="tablist" aria-label="Tea pavilion tasting menus">
              {TASTING_MENUS.map((menu) => (
                <button
                  key={menu.id}
                  id={`menu-tab-${menu.id}`}
                  type="button"
                  role="tab"
                  className="pillar-tab"
                  aria-selected={activeMenu.id === menu.id}
                  aria-controls={`menu-panel-${menu.id}`}
                  onClick={() => {
                    setActiveMenuId(menu.id);
                    setSeatingId(menu.id);
                  }}
                >
                  <span>{menu.label}</span>
                  <span className="mono" style={{ fontSize: '0.7rem', opacity: 0.72 }}>
                    ${menu.pricePerGuest}
                  </span>
                </button>
              ))}
            </div>

            <div
              id={`menu-panel-${activeMenu.id}`}
              role="tabpanel"
              aria-labelledby={`menu-tab-${activeMenu.id}`}
              className="tasting-panel"
            >
              <div className="tasting-panel__meta">
                <div>
                  <h3 style={{ fontSize: '1.85rem' }}>{activeMenu.label}</h3>
                  <p className="mono" style={{ fontSize: 'var(--text-xs)', color: 'var(--ink-muted)', marginTop: '0.25rem' }}>
                    {activeMenu.hours} · {activeMenu.duration}
                  </p>
                </div>
                <span className="tasting-panel__price">${activeMenu.pricePerGuest} / guest</span>
              </div>

              <p style={{ marginTop: '1.15rem', color: 'var(--ink-secondary)', fontSize: 'var(--text-sm)' }}>
                {activeMenu.description}
              </p>

              <ol className="course-list">
                {activeMenu.courses.map((course) => (
                  <li className="course-item" key={course.title}>
                    <div className="course-item__step">{course.step}</div>
                    <h4 className="course-item__title">{course.title}</h4>
                    <div className="course-item__vessel">{course.vessel}</div>
                    <p className="course-item__note">{course.note}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="reveal-on-scroll">
            <div className="tasting-photo">
              <img
                src="/images/tea-ritual.jpg"
                alt="Freshly whisked ceremonial Uji matcha in a dark Kuro-Ash stoneware bowl beside a minimalist wagashi sweet and bamboo whisk"
                width="896"
                height="1152"
                loading="lazy"
              />
            </div>
            <p
              className="mono"
              style={{
                marginTop: '0.85rem',
                fontSize: 'var(--text-xs)',
                color: 'var(--ink-muted)',
              }}
            >
              WAZUKA SINGLE-CULTIVAR TENCHA · WHISKED IN KURO-ASH CHAWAN
            </p>
          </div>
        </div>
      </section>

      {/* Private Tasting Reservation Form */}
      <section id="reserve" className="section section--tinted" aria-labelledby="reserve-heading">
        <div className="container reservation-layout">
          <div>
            <span className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" /> Counter Reservations
            </span>
            <h2 id="reserve-heading" className="process-heading">
              Reserve your seat at the Kyoto counter.
            </h2>
            <p className="process-intro">
              We welcome up to six guests per seating so the room remains unhurried. Guests who
              choose to acquire a vessel tasted during their session receive a complimentary tea
              service credit.
            </p>

            <div className="events-list" aria-label="Upcoming firing calendar">
              <p className="eyebrow" style={{ marginBottom: '0.75rem' }}>
                Upcoming Studio Calendar
              </p>
              {FIRING_EVENTS.map((ev) => (
                <div className="event-row" key={ev.title}>
                  <span className="mono" style={{ fontSize: 'var(--text-xs)', color: 'var(--ink-muted)' }}>
                    {ev.date}
                  </span>
                  <div>
                    <div style={{ fontWeight: 500 }}>{ev.title}</div>
                    <div style={{ fontSize: 'var(--text-xs)', color: 'var(--ink-muted)' }}>
                      {ev.location}
                    </div>
                  </div>
                  <span className="event-status">{ev.status}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="reservation-card">
            <form
              ref={formRef}
              className="reservation-form"
              onSubmit={handleReserveSubmit}
              noValidate
            >
              <fieldset style={{ border: 'none', padding: 0, margin: 0 }}>
                <legend className="field-label" style={{ marginBottom: '0.6rem' }}>
                  Select Tasting Seating
                </legend>
                <div className="seating-options">
                  {TASTING_MENUS.map((menu) => (
                    <label className="seating-option" key={menu.id}>
                      <input
                        type="radio"
                        name="seating"
                        value={menu.id}
                        checked={seatingId === menu.id}
                        onChange={() => {
                          setSeatingId(menu.id);
                          setActiveMenuId(menu.id);
                        }}
                      />
                      <span className="seating-option__name">{menu.label}</span>
                      <span className="seating-option__meta">
                        {menu.hours} · ${menu.pricePerGuest}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="form-row-2">
                <div className="field">
                  <label className="field-label" htmlFor="guest-name">
                    Full Name
                  </label>
                  <span id="guest-name-hint" className="field-hint">
                    Used by our host to greet your party
                  </span>
                  <input
                    id="guest-name"
                    name="name"
                    type="text"
                    className="field-input"
                    required
                    minLength={2}
                    autoComplete="name"
                    placeholder="Kenji Takahashi"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    aria-describedby="guest-name-hint"
                    data-error="guest-name-error"
                  />
                  <div id="guest-name-error" className="field-error">
                    <AlertCircle size={14} role="img" aria-label="Error" />
                    <span>Please enter your full name (at least 2 characters).</span>
                  </div>
                </div>

                <div className="field">
                  <label className="field-label" htmlFor="guest-email">
                    Email Address
                  </label>
                  <span id="guest-email-hint" className="field-hint">
                    Format: you@example.com
                  </span>
                  <input
                    id="guest-email"
                    name="email"
                    type="email"
                    className="field-input"
                    required
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={guestEmail}
                    onChange={(e) => setGuestEmail(e.target.value)}
                    aria-describedby="guest-email-hint"
                    data-error="guest-email-error"
                  />
                  <div id="guest-email-error" className="field-error">
                    <AlertCircle size={14} role="img" aria-label="Error" />
                    <span>Enter a valid email address in the format you@example.com.</span>
                  </div>
                </div>
              </div>

              <div className="form-row-2">
                <div className="field">
                  <label className="field-label" htmlFor="visit-date">
                    Preferred Date
                  </label>
                  <span id="visit-date-hint" className="field-hint">
                    Pavilion open Wednesday through Sunday
                  </span>
                  <input
                    id="visit-date"
                    name="date"
                    type="date"
                    className="field-input"
                    required
                    min={getTodayIso()}
                    value={visitDate}
                    onChange={(e) => setVisitDate(e.target.value)}
                    aria-describedby="visit-date-hint"
                    data-error="visit-date-error"
                  />
                  <div id="visit-date-error" className="field-error">
                    <AlertCircle size={14} role="img" aria-label="Error" />
                    <span>Please select today or a future date.</span>
                  </div>
                </div>

                <div className="field">
                  <label className="field-label" htmlFor="guest-count">
                    Party Size
                  </label>
                  <span id="guest-count-hint" className="field-hint">
                    Intimate counter seating (1–6 guests)
                  </span>
                  <select
                    id="guest-count"
                    name="guests"
                    className="field-select"
                    required
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    aria-describedby="guest-count-hint"
                  >
                    <option value="1">1 Guest</option>
                    <option value="2">2 Guests</option>
                    <option value="3">3 Guests</option>
                    <option value="4">4 Guests</option>
                    <option value="5">5 Guests</option>
                    <option value="6">6 Guests (Full Counter)</option>
                  </select>
                </div>
              </div>

              <div className="field">
                <label className="field-label" htmlFor="visit-notes">
                  Dietary Notes or Vessel Requests (Optional)
                </label>
                <span id="visit-notes-hint" className="field-hint">
                  Let us know allergies or specific Firing #048 pieces you wish to handle
                </span>
                <textarea
                  id="visit-notes"
                  name="notes"
                  rows={3}
                  className="field-textarea"
                  placeholder="e.g. Nut allergy; would love to see the Shiro-Celadon Kyusu in person."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  aria-describedby="visit-notes-hint"
                />
              </div>

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '1rem',
                  paddingTop: '0.75rem',
                  borderTop: '1px solid var(--border-subtle)',
                }}
              >
                <div>
                  <span className="eyebrow">Estimated Tasting Total</span>
                  <div className="mono" style={{ fontSize: '1.15rem', fontWeight: 500 }}>
                    ${estimatedTotal} USD{' '}
                    <span style={{ fontSize: 'var(--text-xs)', color: 'var(--ink-muted)' }}>
                      ({guests} × ${selectedSeating.pricePerGuest})
                    </span>
                  </div>
                </div>

                <button type="submit" className="btn btn-primary">
                  Request Counter Reservation
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Studio Locations */}
      <section className="section" aria-labelledby="locations-heading">
        <div className="container">
          <span className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" /> Two Cities
          </span>
          <h2 id="locations-heading" className="process-heading">
            Studios &amp; Viewing Rooms
          </h2>

          <div className="locations-grid">
            {PAVILION_LOCATIONS.map((loc) => (
              <article className="location-card reveal-on-scroll" key={loc.city}>
                <span className="eyebrow">{loc.role}</span>
                <h3>{loc.city}</h3>
                <p style={{ color: 'var(--ink-secondary)', fontSize: 'var(--text-sm)' }}>
                  <MapPin
                    size={14}
                    aria-hidden="true"
                    style={{ display: 'inline', verticalAlign: '-2px', marginRight: '0.45rem' }}
                  />
                  {loc.address}
                </p>
                <p style={{ color: 'var(--ink-secondary)', fontSize: 'var(--text-sm)' }}>
                  <Clock
                    size={14}
                    aria-hidden="true"
                    style={{ display: 'inline', verticalAlign: '-2px', marginRight: '0.45rem' }}
                  />
                  {loc.hours}
                </p>
                <p
                  className="mono"
                  style={{
                    marginTop: '0.6rem',
                    paddingTop: '0.85rem',
                    borderTop: '1px solid var(--border-subtle)',
                    fontSize: 'var(--text-xs)',
                    color: 'var(--ink-muted)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '0.5rem',
                  }}
                >
                  <span>{loc.coordinates}</span>
                  <span>{loc.phone}</span>
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Reservation Confirmation Modal (<dialog>) */}
      <dialog
        ref={confirmDialogRef}
        className="kobo-dialog kobo-dialog--modal"
        style={{ width: 'min(92vw, 540px)' }}
        aria-labelledby="booking-confirm-title"
        {...{ closedby: 'any' }}
      >
        {bookingReceipt && (
          <div className="confirm-modal-inner">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="confirm-modal-code">
                <Check size={14} aria-hidden="true" /> Confirmed · {bookingReceipt.code}
              </span>
              <button
                type="button"
                className="icon-close-btn"
                onClick={handleCloseConfirmation}
                aria-label="Close reservation confirmation"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <div>
              <h2 id="booking-confirm-title" style={{ fontSize: '2.1rem' }}>
                We look forward to pouring for you, {bookingReceipt.name}.
              </h2>
              <p style={{ marginTop: '0.65rem', color: 'var(--ink-secondary)', fontSize: 'var(--text-sm)' }}>
                A copy of your pavilion itinerary and Higashiyama courtyard walking directions has
                been prepared for <strong>{bookingReceipt.email}</strong>.
              </p>
            </div>

            <dl className="vessel-modal__specs">
              <div>
                <dt>Seating</dt>
                <dd>{bookingReceipt.seating.label}</dd>
              </div>
              <div>
                <dt>Date &amp; Hours</dt>
                <dd>
                  <Calendar
                    size={12}
                    aria-hidden="true"
                    style={{ display: 'inline', verticalAlign: '-1px', marginRight: '0.3rem' }}
                  />
                  {bookingReceipt.date} ({bookingReceipt.seating.hours})
                </dd>
              </div>
              <div>
                <dt>Party</dt>
                <dd>
                  {bookingReceipt.guests} {bookingReceipt.guests === 1 ? 'Guest' : 'Guests'}
                </dd>
              </div>
              <div>
                <dt>Tasting Total</dt>
                <dd className="mono">${bookingReceipt.total} USD (Settled in Pavilion)</dd>
              </div>
            </dl>

            {bookingReceipt.notes && (
              <p style={{ fontSize: 'var(--text-xs)', color: 'var(--ink-muted)' }}>
                <strong>Studio Notes:</strong> {bookingReceipt.notes}
              </p>
            )}

            <button
              type="button"
              className="btn btn-primary"
              onClick={handleCloseConfirmation}
            >
              Done
            </button>
          </div>
        )}
      </dialog>
    </>
  );
}
