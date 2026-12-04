import { EVENT, EVENTO, VIAGGIO, PROGRAMMA, QUOTA, FOOTER } from '../content.js'
import Lockup from './Logo.jsx'

const Lines = ({ lines }) => lines.map((l, i) => <span key={i} className="line">{l}</span>)

export function Evento() {
  return (
    <section className="section" id="evento" aria-labelledby="evento-t">
      <div className="wrap split">
        <div>
          <p className="eyebrow">{EVENTO.eyebrow}</p>
          <h2 id="evento-t" className="title title--md"><Lines lines={EVENTO.title} /></h2>
          <figure className="evento__photo">
            <img src={EVENTO.photo.src} srcSet={EVENTO.photo.srcSet} sizes="(max-width: 900px) 100vw, 40vw" alt={EVENTO.photo.alt} loading="lazy" decoding="async" width="1200" height="1800" />
          </figure>
        </div>
        <div className="prose">
          <p className="big">{EVENTO.big}</p>
          {EVENTO.body.map((p) => <p key={p}>{p}</p>)}
        </div>
      </div>
      <div className="wrap pillars">
        {EVENTO.pillars.map((p, i) => (
          <article className="pillar" key={p.t}>
            <span className="pillar__n">0{i + 1}</span>
            <h3>{p.t}</h3>
            <p>{p.d}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export function Viaggio() {
  return (
    <section className="section section--photo" id="viaggio" aria-labelledby="viaggio-t">
      <img className="section__bg" src={VIAGGIO.photo.src} srcSet={VIAGGIO.photo.srcSet} sizes="100vw" alt={VIAGGIO.photo.alt} loading="lazy" decoding="async" />
      <div className="section__shade" />
      <div className="wrap">
        <p className="eyebrow">{VIAGGIO.eyebrow}</p>
        <h2 id="viaggio-t" className="title title--md"><Lines lines={VIAGGIO.title} /></h2>
        <p className="lead lead--light">{VIAGGIO.lead}</p>
        <dl className="specs">
          {VIAGGIO.specs.map((s) => (
            <div key={s.k}><dt>{s.k}</dt><dd>{s.v}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  )
}

export function Programma() {
  return (
    <section className="section section--cream section--long" id="programma" aria-labelledby="prog-t">
      <div className="wrap">
        <p className="eyebrow">{PROGRAMMA.eyebrow}</p>
        <h2 id="prog-t" className="title title--md">{PROGRAMMA.title}</h2>
        <div className="days">
          {PROGRAMMA.days.map((d, i) => (
            <article key={d.date} className={`day${d.key ? ' is-key' : ''}`} aria-labelledby={`day-${i}`}>
              <header className="day__head">
                <span className="day__n">Giorno {i + 1}</span>
                <time className="day__date">{d.date}</time>
                <h3 id={`day-${i}`} className="day__t">{d.t}</h3>
              </header>
              <ul className="day__list">
                {d.items.map((it) => <li key={it}>{it}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Quota() {
  return (
    <section className="section" id="quota" aria-labelledby="quota-t">
      <div className="wrap split">
        <div>
          <p className="eyebrow">{QUOTA.eyebrow}</p>
          <h2 id="quota-t" className="price">
            <span className="price__n">{QUOTA.price}</span>
            <span className="price__per">{QUOTA.per}</span>
          </h2>
          <a href="#registrati" className="btn price__cta">Prenota il tuo posto</a>
        </div>
        <div className="quota">
          <p className="quota__in">{QUOTA.includes}</p>
          <div className="quota__out">
            <h3>{QUOTA.excludesTitle}</h3>
            <ul>{QUOTA.excludes.map((e) => <li key={e}>{e}</li>)}</ul>
          </div>
          <p className="quota__note">{QUOTA.note}</p>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__inner">
        <div>
          <Lockup className="lockup--footer" />
          <p className="footer__big"><Lines lines={FOOTER.claim} /></p>
        </div>
        <div className="footer__cols">
          {EVENT.instagramAccounts.map((a) => (
            <a key={a.handle} className="link" href={a.url} target="_blank" rel="noopener">Instagram · {a.handle}</a>
          ))}
          <a className="link" href={`mailto:${EVENT.email}`}>{EVENT.email}</a>
          <span>© 2026 DAY OFF × Random Chic</span>
        </div>
      </div>
    </footer>
  )
}
