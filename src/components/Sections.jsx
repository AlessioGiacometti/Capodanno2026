import { EVENT, EVENTO, VIAGGIO, PROGRAMMA, FAQ, FOOTER } from '../content.js'
import Lockup from './Logo.jsx'

const Lines = ({ lines }) => lines.map((l, i) => <span key={i} className="line">{l}</span>)

export function Evento() {
  return (
    <section className="section" id="evento" aria-labelledby="evento-t">
      <div className="wrap split">
        <div>
          <p className="eyebrow">{EVENTO.eyebrow}</p>
          <h2 id="evento-t" className="title"><Lines lines={EVENTO.title} /></h2>
        </div>
        <div className="prose">
          <p className="big">{EVENTO.big}</p>
          <p>{EVENTO.body}</p>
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
        <h2 id="viaggio-t" className="title"><Lines lines={VIAGGIO.title} /></h2>
        <p className="lead lead--light">{VIAGGIO.lead}</p>
        <dl className="specs">
          {VIAGGIO.specs.map((s) => (
            <div key={s.k}><dt>{s.k}</dt><dd data-assumed>{s.v}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  )
}

export function Programma() {
  return (
    <section className="section section--cream" id="programma" aria-labelledby="prog-t">
      <div className="wrap">
        <p className="eyebrow">{PROGRAMMA.eyebrow}</p>
        <h2 id="prog-t" className="title">{PROGRAMMA.title}</h2>
        <ol className="timeline">
          {PROGRAMMA.steps.map((s) => (
            <li key={s.t} className={s.key ? 'is-key' : undefined}>
              <time>{s.time}</time>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function Faq() {
  return (
    <section className="section" id="info" aria-labelledby="faq-t">
      <div className="wrap split">
        <div>
          <p className="eyebrow">{FAQ.eyebrow}</p>
          <h2 id="faq-t" className="title"><Lines lines={FAQ.title} /></h2>
          <p className="lead">
            Non trovi la risposta? Scrivici su Instagram{' '}
            <a className="link" href={EVENT.instagram} target="_blank" rel="noopener">{EVENT.instagramHandle}</a>.
          </p>
        </div>
        <div className="faq">
          {FAQ.items.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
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
          <a className="link" href={EVENT.instagram} target="_blank" rel="noopener">Instagram · {EVENT.instagramHandle}</a>
          <a className="link" href={`mailto:${EVENT.email}`}>{EVENT.email}</a>
          <span>© 2026 DAY OFF × Random Chic</span>
        </div>
      </div>
    </footer>
  )
}
