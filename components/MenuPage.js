'use client';

// Table-QR menu: menu only, big text, quick category jumps and a search box.
import { useMemo, useState } from 'react';
import { site } from '../site.config';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

export default function MenuPage() {
  const [q, setQ] = useState('');
  const query = q.trim().toLowerCase();

  const sections = useMemo(
    () => site.fullMenu
      .map((s) => ({ ...s, items: query ? s.items.filter(([n]) => n.toLowerCase().includes(query)) : s.items }))
      .filter((s) => s.items.length),
    [query]
  );

  return (
    <div className="mp">
      <div className="preview">{site.previewBanner}</div>
      <header className="mp-top">
        <div className="mp-wrap">
          <a className="brand" href={`${basePath}/`}>
            <span className="b1">{site.name}</span>
            <span className="b2"><span className="veg" aria-hidden="true" /> Restaurant · Pure Veg</span>
          </a>
          <p className="mp-script">Our Menu</p>
        </div>
      </header>

      <div className="mp-bar">
        <div className="mp-wrap">
          <input
            className="mp-search" type="search" placeholder="Search the menu, e.g. paneer" aria-label="Search the menu"
            value={q} onChange={(e) => setQ(e.target.value)}
          />
          {!query && (
            <nav className="mp-cats" aria-label="Menu sections">
              {site.fullMenu.map((s) => <a key={s.id} href={`#${s.id}`}>{s.cat}</a>)}
            </nav>
          )}
        </div>
      </div>

      <main className="mp-wrap">
        <p className="mp-note"><span className="veg" aria-hidden="true" /> 100% pure veg. Jain and no onion-garlic on request, just ask.</p>
        {sections.map((s) => (
          <section className="mp-sec" id={s.id} key={s.id}>
            <h2>{s.cat}</h2>
            <ul>
              {s.items.map(([name, price]) => (
                <li key={name}>
                  <span className="veg" aria-hidden="true" />
                  <b>{name}</b>
                  <i className="dots" />
                  <span className={price ? 'p' : 'p ask'}>{price ? `₹${price}` : 'Ask'}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
        {!sections.length && <p className="mp-empty">No dish called “{q}”. Ask our staff, we may still make it for you.</p>}
        <p className="mp-foot">Prices may change. Ask our staff for today’s specials.</p>
      </main>

      <footer className="mp-footer">
        <p className="fname">{site.fullName}</p>
        <p>{site.hours}</p>
        <p><a href={`tel:${site.tel}`}>{site.phone}</a> · <a href={`${basePath}/`}>Visit our website</a></p>
      </footer>
    </div>
  );
}
