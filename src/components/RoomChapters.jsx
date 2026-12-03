import { useEffect, useRef, useState } from 'react'
import { HOTEL } from '../content.js'

/*
  Momento "photo-chapters" (taste-skill): la sezione resta ferma sullo schermo mentre
  ogni foto viene scoperta dalla successiva dal basso, con il pannello che cambia camera.
  Attivo su qualsiasi larghezza con schermo alto almeno 560px (telefoni in verticale inclusi).
  A riposo (reduced motion, telefono in orizzontale) le camere stanno in griglia.
*/
export default function RoomChapters() {
  const rooms = HOTEL.rooms
  const n = rooms.length
  const sectionRef = useRef(null)
  const picsRef = useRef([])
  const [live, setLive] = useState(false)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const mqTall = window.matchMedia('(min-height: 560px)')
    const update = () => setLive(!mqMotion.matches && mqTall.matches)
    update()
    mqMotion.addEventListener('change', update)
    mqTall.addEventListener('change', update)
    return () => {
      mqMotion.removeEventListener('change', update)
      mqTall.removeEventListener('change', update)
    }
  }, [])

  useEffect(() => {
    if (!live) return
    let raf = 0
    const tick = () => {
      raf = 0
      const el = sectionRef.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const scrollable = el.offsetHeight - window.innerHeight
      const p = Math.min(1, Math.max(0, -r.top / scrollable)) // 0..1 lungo la sezione
      const pos = p * (n - 1) // 0..n-1
      picsRef.current.forEach((pic, i) => {
        if (!pic || i === 0) return
        // ogni capitolo: la tendina occupa il 55% del suo tratto, poi la foto resta ferma
        const local = Math.min(1, Math.max(0, (pos - (i - 1)) / 0.55))
        const e = 1 - Math.pow(1 - local, 3)
        pic.style.setProperty('--c', `${(1 - e) * 100}%`)
        pic.style.setProperty('--z', String(1.08 - 0.08 * e))
      })
      // la camera i diventa attiva quando la sua tendina è a metà (pos = i - 1 + 0.275)
      setActive(Math.min(n - 1, Math.floor(pos + 0.725)))
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(tick) }
    tick()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [live, n])

  return (
    <section
      ref={sectionRef}
      id="hotel"
      className={`chapters${live ? ' is-live' : ''}`}
      style={{ '--hold': n - 1 }}
      aria-labelledby="hotel-t"
    >
      <div className="chapters__inner wrap">
        <div className="chapters__head">
          <div>
            <p className="eyebrow">{HOTEL.eyebrow}</p>
            <h2 id="hotel-t" className="title">{HOTEL.title}</h2>
          </div>
          <p className="lead lead--narrow">{HOTEL.lead}</p>
        </div>

        <div className="chapters__stage">
          {rooms.map((r, i) => (
            <figure key={r.src} className="chapters__pic" ref={(el) => (picsRef.current[i] = el)}>
              <img src={r.src} srcSet={r.srcSet} sizes="(max-width: 800px) 100vw, 1240px" alt={r.alt} loading={live ? 'eager' : 'lazy'} decoding="async" />
              {!live && (
                <figcaption className="chapters__words chapters__words--rest">
                  <h3>{r.t}</h3>
                  <p>{r.d}</p>
                </figcaption>
              )}
            </figure>
          ))}

          {live && (
            <div className="chapters__panel">
              <p className="chapters__count">
                <b>{String(active + 1).padStart(2, '0')}</b> / {String(n).padStart(2, '0')}
              </p>
              <div className="chapters__list">
                {rooms.map((r, i) => (
                  <div key={r.t} className={`chapters__words${i === active ? ' is-on' : ''}`} aria-hidden={i !== active}>
                    <h3>{r.t}</h3>
                    <p>{r.d}</p>
                  </div>
                ))}
              </div>
              <div className="chapters__dots" aria-hidden="true">
                {rooms.map((r, i) => <i key={r.t} className={i <= active ? 'on' : ''} />)}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
