'use client';

import { useEffect, useMemo, useState } from 'react';
import { site, photoSets, PHOTO_SET } from '../site.config';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
const photo = (key) => `${basePath}${photoSets[PHOTO_SET][key]}`;
const ext = { target: '_blank', rel: 'noopener noreferrer' };
const wa = (text) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

const Svg = ({ children, size = 20 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
);
const icons = {
  pin: <><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></>,
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />,
  chat: <><path d="M20 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.2-4.2A8.5 8.5 0 1 1 20 11.5z" /><path d="M9 9.5c.3 1.8 1.8 3.6 4 4.4l1-1.2 1.6.8" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  leaf: <><path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14z" /><path d="M5 19 13 11" /></>,
  tree: <><path d="M12 22v-6" /><path d="M12 16a6 6 0 0 0 4.5-10A5 5 0 0 0 7.5 6 6 6 0 0 0 12 16z" /></>,
  family: <><circle cx="8" cy="7" r="2.5" /><circle cx="16" cy="7" r="2.5" /><path d="M3.5 20v-4a4.5 4.5 0 0 1 9 0v4" /><path d="M12.5 15a3.5 3.5 0 0 1 7 0v5" /></>,
  pen: <><path d="M4 20c4-1 6-3 7-6l6-9 2 1.5-5.5 9.2C12 18.6 9 20 4 20z" /><path d="M11 14l2.5 1.5" /></>,
  wifi: <><path d="M2.5 9a14 14 0 0 1 19 0" /><path d="M5.5 12.5a9.5 9.5 0 0 1 13 0" /><path d="M8.7 16a5 5 0 0 1 6.6 0" /><circle cx="12" cy="19.2" r=".8" fill="currentColor" /></>,
  card: <><rect x="3" y="5.5" width="18" height="13" rx="2" /><path d="M3 10h18M7 15h3" /></>,
  arrowL: <path d="M15 5l-7 7 7 7" />,
  arrowR: <path d="M9 5l7 7-7 7" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
};
const I = ({ n, size }) => <Svg size={size}>{icons[n]}</Svg>;

// Calligraphic swash under headings, a nod to the live calligraphy at the restaurant.
const Swash = () => (
  <svg className="swash" viewBox="0 0 240 24" aria-hidden="true">
    <path d="M4 15c30-10 62-12 92-4 10 3 18 5 24 2 6-3 2-9-3-6s1 11 10 11c26 1 64-16 109-10" />
    <path d="M120 3l3 3-3 3-3-3z" className="dot" />
  </svg>
);

const VegMark = ({ big }) => <span className={`veg ${big ? 'big' : ''}`} aria-hidden="true" />;

const Head = ({ script, title, center, light }) => (
  <div className={`head ${center ? 'center' : ''} ${light ? 'light' : ''}`}>
    <p className="script">{script}</p>
    <h2>{title}</h2>
    <Swash />
  </div>
);

const emptyForm = { name: '', phone: '', date: '', slot: '', guests: '', seating: 'No preference', quick: [], message: '' };

export default function Site() {
  const [tab, setTab] = useState(-1); // -1 = All
  const [lb, setLb] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(false);
  const [today, setToday] = useState('');

  useEffect(() => {
    const d = new Date();
    setToday(new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10));
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((x) => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }),
      { threshold: 0.1 }
    );
    document.querySelectorAll('.reveal:not(.in)').forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [tab, done]);

  useEffect(() => {
    if (lb === null) return;
    const n = site.gallery.length;
    const onKey = (e) => {
      if (e.key === 'Escape') setLb(null);
      if (e.key === 'ArrowRight') setLb((i) => (i + 1) % n);
      if (e.key === 'ArrowLeft') setLb((i) => (i - 1 + n) % n);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lb]);

  const set = (k, v) => { setForm((f) => ({ ...f, [k]: v })); setErrors((e) => ({ ...e, [k]: undefined })); };
  const toggleQuick = (q) => setForm((f) => ({ ...f, quick: f.quick.includes(q) ? f.quick.filter((x) => x !== q) : [...f.quick, q] }));

  const validate = () => {
    const e = {};
    if (form.name.trim().length < 2) e.name = 'Please enter your name.';
    const digits = form.phone.replace(/[\s()-]/g, '');
    if (!/^(\+?91|0)?[6-9]\d{9}$/.test(digits)) e.phone = 'Please enter a 10-digit mobile number.';
    if (!form.date) e.date = 'Please pick a date.';
    else if (today && form.date < today) e.date = 'This date has already passed.';
    if (!form.slot) e.slot = 'Please choose a meal.';
    if (!form.guests) e.guests = 'How many people are coming?';
    return e;
  };

  const onSubmit = (ev) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    const first = Object.keys(e)[0];
    if (first) { document.getElementById(`f-${first}`)?.focus(); return; }
    setDone(true);
    setTimeout(() => document.getElementById('inquire')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
  };

  const niceDate = form.date
    ? new Date(`${form.date}T00:00`).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })
    : '';

  const summary = [
    ['Name', form.name.trim()],
    ['Phone', form.phone.trim()],
    ['Date', niceDate],
    ['Meal', form.slot],
    ['Guests', form.guests],
    ['Seating', form.seating],
    ['Requests', [...form.quick, form.message.trim()].filter(Boolean).join('; ')],
  ].filter(([, v]) => v);

  const waText = [
    `Hello ${site.fullName}! I would like to book a table.`,
    '',
    ...summary.map(([k, v]) => `${k}: ${v}`),
    '',
    '(Sent from the website)',
  ].join('\n');

  const shown = useMemo(
    () => (tab === -1 ? site.menuCats.map((c, i) => ({ c, i })) : [{ c: site.menuCats[tab], i: tab }]),
    [tab]
  );

  const helloWa = wa(`Hello ${site.fullName}! I have a question.`);

  return (
    <>
      <div className="preview">{site.previewBanner}</div>

      <nav>
        <div className="wrap">
          <a href="#top" className="brand" aria-label={`${site.fullName}, home`}>
            <span className="b1">{site.name}</span>
            <span className="b2"><VegMark /> Restaurant · Pure Veg</span>
          </a>
          <ul>
            <li><a href="#about">Garden</a></li>
            <li><a href="#menu">Menu</a></li>
            <li><a href="#gallery">Gallery</a></li>
            <li><a href="#reviews">Reviews</a></li>
            <li><a href="#visit">Visit</a></li>
          </ul>
          <a className="btn btn-saffron sm" href="#inquire">Book a table</a>
        </div>
      </nav>

      <header className="hero" id="top">
        <div className="wrap">
          <div className="hero-text">
            <p className="badge"><VegMark big /> 100% Pure Veg <span lang="mr">· शुद्ध शाकाहारी</span></p>
            <p className="script">{site.hero.script} {site.fullName}</p>
            <h1>{site.hero.title}</h1>
            <p className="lead">{site.hero.lead}</p>
            <div className="cta">
              <a className="btn btn-saffron" href="#inquire">Book a Group Table / Inquire</a>
              <a className="btn btn-wa" href={helloWa} {...ext}><I n="chat" /> Chat on WhatsApp</a>
            </div>
          </div>
          <figure className="hero-photo">
            <img src={photo('day')} alt="Garden View Restaurant's green front with lattice pillars and trees behind" fetchPriority="high" />
            <figcaption><I n="pin" size={16} /> Kapadia Market, Matheran</figcaption>
          </figure>
        </div>
      </header>

      <section className="info" aria-label="Quick details">
        <div className="wrap grid">
          {site.info.map((i) => <div className="cell" key={i.label}><small>{i.label}</small><p>{i.value}</p></div>)}
        </div>
      </section>

      <section id="about">
        <div className="wrap about">
          <div className="reveal">
            <Head script={site.about.script} title={site.about.title} />
            {site.about.text.map((t) => <p className="body" key={t.slice(0, 20)}>{t}</p>)}
          </div>
          <div className="about-pics reveal">
            <img className="arch" src={photo('night')} alt="The restaurant sign lit up at night" />
            <img className="small" src={photo('inside')} alt="Indoor seating with wooden chairs" />
          </div>
        </div>
        <div className="wrap">
          <div className="hl">
            {site.highlights.map((h) => (
              <div className="hl-item reveal" key={h.title}>
                <span className="ic"><I n={h.icon} size={24} /></span>
                <div><h3>{h.title}</h3><p>{h.text}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="callig">
        <div className="wrap cg">
          <div className="reveal">
            <Head script={site.calligraphy.script} title={site.calligraphy.title} light />
            <p className="body">{site.calligraphy.text}</p>
            <a className="btn btn-cream" href="#inquire">Add it to your visit</a>
          </div>
          <div className="cg-pic reveal">
            <img src={photo('calligraphy')} alt="Calligraphy art" />
            <span className="cg-word" aria-hidden="true">Matheran</span>
          </div>
        </div>
      </section>

      <section className="menu" id="menu">
        <div className="wrap">
          <Head script="Hot & fresh" title="Our Menu" center />
          <div className="tabs" role="tablist" aria-label="Menu categories">
            {[{ c: 'All', i: -1 }, ...site.menuCats.map((c, i) => ({ c, i }))].map(({ c, i }) => (
              <button key={c} role="tab" aria-selected={tab === i} className={`tab ${tab === i ? 'on' : ''}`} onClick={() => setTab(i)}>{c}</button>
            ))}
          </div>
          <div role="tabpanel" className="menu-panel">
            {shown.map(({ c, i }) => (
              <div className="mcat" key={c}>
                {tab === -1 && <h3 className="mcat-h">{c}</h3>}
                <ul className="items">
                  {site.menu.filter((m) => m.cat === i).map((it) => (
                    <li key={it.name}>
                      <div className="line">
                        <VegMark />
                        <b>{it.name}</b>
                        {it.tag && <em>{it.tag}</em>}
                        <i className="dots" />
                        <span className="price">{it.price ? `₹${it.price}` : ''}</span>
                      </div>
                      <p>{it.desc}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="note"><VegMark /> {site.menuNote}</p>
          <p className="menu-more"><a className="btn btn-saffron" href={`${basePath}/menu/`}>See the full menu with prices</a></p>
        </div>
      </section>

      <section id="gallery">
        <div className="wrap">
          <Head script="Take a look" title="Around Garden View" center />
          <div className="gal">
            {site.gallery.map((g, i) => (
              <button type="button" className="g reveal" key={g.caption} onClick={() => setLb(i)} aria-label={`Open photo: ${g.caption}`}>
                <img src={photo(g.photo)} alt={g.caption} loading="lazy" />
                <span>{g.caption}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="reviews" id="reviews">
        <div className="wrap">
          <Head script={site.reviews.script} title={site.reviews.title} center />
          <p className="body rv-intro">{site.reviews.intro}</p>
          <ul className="rv-list">
            {site.reviews.items.map((r) => (
              <li className={`rv reveal ${r.note ? 'rv-note' : ''}`} key={r.name || r.note}>
                <div className="rv-top">
                  {r.name
                    ? <span className="rv-av" aria-hidden="true">{r.name[0]}</span>
                    : <span className="rv-av note" aria-hidden="true"><I n="leaf" size={20} /></span>}
                  <div>
                    <b>{r.name || r.note}</b>
                    <small>{r.name ? 'Google review' : 'Guest note · common theme'}</small>
                  </div>
                </div>
                <div className="rv-meta">
                  <span className="rv-tag">{r.tag}</span>
                  {r.stars && <span className="rv-stars" role="img" aria-label={`Rated ${r.stars} out of 5`}>{'★'.repeat(r.stars)}</span>}
                </div>
                <p>{r.text}</p>
              </li>
            ))}
          </ul>
          <p className="rv-more"><a className="btn btn-line" href={site.mapsLink} {...ext}><I n="pin" /> Read all reviews on Google Maps</a></p>
        </div>
      </section>

      <section className="inquire" id="inquire">
        <div className="wrap iq">
          <div className="iq-side">
            <Head script={site.inquiry.script} title={site.inquiry.title} light />
            <p className="body">{site.inquiry.text}</p>
            <ul className="iq-facts">
              <li><I n="clock" /> {site.hours}</li>
              <li><I n="family" /> Families, school trips and tour groups welcome</li>
              <li><I n="leaf" /> Jain and no onion-garlic food on request</li>
            </ul>
            <p className="iq-or">Prefer to talk? <a href={`tel:${site.tel}`}>Call {site.phone}</a></p>
          </div>

          {!done ? (
            <form className="card-form" onSubmit={onSubmit} noValidate>
              <div className="f2">
                <Field id="name" label="Full name" err={errors.name}>
                  <input id="f-name" autoComplete="name" value={form.name} onChange={(e) => set('name', e.target.value)} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'e-name' : undefined} />
                </Field>
                <Field id="phone" label="Phone / WhatsApp" err={errors.phone}>
                  <input id="f-phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="98xxx xxxxx" value={form.phone} onChange={(e) => set('phone', e.target.value)} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'e-phone' : undefined} />
                </Field>
              </div>
              <Field id="date" label="Visit date" err={errors.date}>
                <input id="f-date" type="date" min={today || undefined} value={form.date} onChange={(e) => set('date', e.target.value)} aria-invalid={!!errors.date} aria-describedby={errors.date ? 'e-date' : undefined} />
              </Field>
              <Chips id="slot" label="Meal" options={site.inquiry.slots} value={form.slot} onPick={(v) => set('slot', v)} err={errors.slot} />
              <Chips id="guests" label="Number of guests" options={site.inquiry.guests} value={form.guests} onPick={(v) => set('guests', v)} err={errors.guests} />
              <Chips id="seating" label="Seating preference" options={site.inquiry.seating} value={form.seating} onPick={(v) => set('seating', v)} />
              <fieldset className="fld">
                <legend>Special requests <span className="opt">(optional)</span></legend>
                <div className="chips">
                  {site.inquiry.quick.map((q) => (
                    <button type="button" key={q} className={`chip ${form.quick.includes(q) ? 'on' : ''}`} aria-pressed={form.quick.includes(q)} onClick={() => toggleQuick(q)}>
                      {form.quick.includes(q) && <I n="check" size={15} />}{q}
                    </button>
                  ))}
                </div>
                <textarea id="f-message" aria-label="Other requests" placeholder="Anything else? e.g. 20 Gujarati thalis ready by 1 PM" value={form.message} onChange={(e) => set('message', e.target.value)} />
              </fieldset>
              <button className="btn btn-saffron full" type="submit">Continue</button>
              {Object.values(errors).some(Boolean) && <p className="err center" role="alert">Please fix the highlighted fields.</p>}
            </form>
          ) : (
            <div className="card-form confirm reveal" role="status">
              <span className="tick"><I n="check" size={28} /></span>
              <h3>Almost done, {form.name.trim().split(' ')[0]}!</h3>
              <p className="muted">Check your details, then send them to Garden View on WhatsApp. Your table is confirmed when the restaurant replies.</p>
              <dl>
                {summary.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
              </dl>
              <a className="btn btn-wa full" href={wa(waText)} {...ext}><I n="chat" /> Send Inquiry via WhatsApp</a>
              <div className="confirm-row">
                <button type="button" className="link" onClick={() => setDone(false)}>Edit details</button>
                <button type="button" className="link" onClick={() => { setForm(emptyForm); setDone(false); }}>Start over</button>
              </div>
            </div>
          )}
        </div>
      </section>

      <section id="visit">
        <div className="wrap visit">
          <div>
            <Head script="Come say hello" title="Find us in Matheran" />
            <div className="vrow"><span className="ic"><I n="pin" /></span><div><b>Address</b><p>{site.address}</p></div></div>
            <div className="vrow"><span className="ic"><I n="tree" /></span><div><b>Landmarks</b><p>{site.landmarks.join(' · ')}</p></div></div>
            <div className="vrow"><span className="ic"><I n="clock" /></span><div><b>Hours</b><p>{site.hours}</p></div></div>
            <div className="vrow"><span className="ic"><I n="phone" /></span><div><b>Phone / WhatsApp</b><p><a href={`tel:${site.tel}`}>{site.phone}</a></p></div></div>
            <div className="links">
              <a className="btn btn-saffron" href={`tel:${site.tel}`}><I n="phone" /> Call now</a>
              <a className="btn btn-line" href={site.mapsLink} {...ext}><I n="pin" /> Directions</a>
              <a className="btn btn-line" href={helloWa} {...ext}><I n="chat" /> WhatsApp</a>
            </div>
            <p className="muted small">Matheran is car-free: walk, take a horse or a hand-rickshaw from the station or Dasturi car park.</p>
          </div>
          <div className="mapwrap"><iframe title="Map: Garden View Restaurant, Matheran" loading="lazy" src={site.mapEmbed} /></div>
        </div>
      </section>

      <footer>
        <div className="wrap foot">
          <div>
            <p className="fname">{site.fullName}</p>
            <p className="fkind"><VegMark /> {site.kind} · {site.place}</p>
          </div>
          <div className="fcol">
            <p>{site.address}</p>
            <p>{site.hours} · <a href={`tel:${site.tel}`}>{site.phone}</a></p>
          </div>
        </div>
        <p className="fnote">Concept preview made for {site.fullName}, for the owner to review. Photos and menu to be confirmed by the restaurant.</p>
      </footer>

      <div className="mbar">
        <a href={`tel:${site.tel}`}><I n="phone" /> Call</a>
        <a href={helloWa} {...ext}><I n="chat" /> WhatsApp</a>
        <a href="#inquire" className="hot">Book a table</a>
      </div>

      {lb !== null && (
        <div className="lb" role="dialog" aria-modal="true" aria-label={site.gallery[lb].caption} onClick={() => setLb(null)}>
          <button className="lb-btn x" aria-label="Close" onClick={() => setLb(null)}><I n="close" /></button>
          <button className="lb-btn l" aria-label="Previous photo" onClick={(e) => { e.stopPropagation(); setLb((lb - 1 + site.gallery.length) % site.gallery.length); }}><I n="arrowL" /></button>
          <figure onClick={(e) => e.stopPropagation()}>
            <img src={photo(site.gallery[lb].photo)} alt={site.gallery[lb].caption} />
            <figcaption>{site.gallery[lb].caption}</figcaption>
          </figure>
          <button className="lb-btn r" aria-label="Next photo" onClick={(e) => { e.stopPropagation(); setLb((lb + 1) % site.gallery.length); }}><I n="arrowR" /></button>
        </div>
      )}
    </>
  );
}

function Field({ id, label, err, children }) {
  return (
    <div className={`fld ${err ? 'bad' : ''}`}>
      <label htmlFor={`f-${id}`}>{label}</label>
      {children}
      {err && <p className="err" id={`e-${id}`}>{err}</p>}
    </div>
  );
}

function Chips({ id, label, options, value, onPick, err }) {
  return (
    <fieldset className={`fld ${err ? 'bad' : ''}`} aria-describedby={err ? `e-${id}` : undefined}>
      <legend>{label}</legend>
      <div className="chips" role="radiogroup" aria-label={label}>
        {options.map((o, i) => (
          <button
            type="button" role="radio" aria-checked={value === o} key={o}
            id={i === 0 ? `f-${id}` : undefined}
            className={`chip ${value === o ? 'on' : ''}`} onClick={() => onPick(o)}
          >{value === o && <I n="check" size={15} />}{o}</button>
        ))}
      </div>
      {err && <p className="err" id={`e-${id}`}>{err}</p>}
    </fieldset>
  );
}
