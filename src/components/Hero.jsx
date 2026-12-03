import { useEffect, useRef, useState } from 'react'
import { EVENT, HERO } from '../content.js'
import Lockup from './Logo.jsx'

function useCountdown(target) {
  const calc = () => Math.max(0, new Date(target).getTime() - Date.now())
  const [ms, setMs] = useState(calc)
  useEffect(() => {
    const id = setInterval(() => setMs(calc()), 1000)
    return () => clearInterval(id)
  }, [target])
  const s = Math.floor(ms / 1000)
  return { d: Math.floor(s / 86400), h: Math.floor(s / 3600) % 24, m: Math.floor(s / 60) % 60, s: s % 60 }
}

const pad = (n) => String(n).padStart(2, '0')

export default function Hero() {
  const [entered, setEntered] = useState(false)
  const [hasVideo, setHasVideo] = useState(true)
  const videoRef = useRef(null)
  const t = useCountdown(EVENT.midnight)

  useEffect(() => {
    const id = requestAnimationFrame(() => setEntered(true))
    return () => cancelAnimationFrame(id)
  }, [])

  // Video leggero su mobile, pieno su desktop; se il file non c'è resta la foto
  const mobile = typeof window !== 'undefined' && window.matchMedia('(max-width: 800px)').matches
  const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // Autoplay affidabile su telefono:
  // - React non scrive l'attributo `muted` nell'HTML, e iOS/Android avviano da soli solo i video
  //   muti "per attributo": lo impostiamo a mano prima di chiamare play().
  // - Se il telefono blocca comunque l'avvio (es. iPhone in Risparmio energetico), il video parte
  //   al primo tocco o scroll sulla pagina.
  // - Fuori schermo si mette in pausa, per non consumare batteria.
  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    v.muted = true
    v.defaultMuted = true
    v.setAttribute('muted', '')
    v.setAttribute('playsinline', '')
    v.setAttribute('webkit-playsinline', '')

    let visible = true
    const tryPlay = () => { if (visible && v.paused) v.play().catch(() => {}) }
    const onGesture = () => { tryPlay(); if (!v.paused) removeGesture() }
    const events = ['touchstart', 'pointerdown', 'scroll', 'keydown']
    const removeGesture = () => events.forEach((e) => window.removeEventListener(e, onGesture))
    events.forEach((e) => window.addEventListener(e, onGesture, { passive: true }))

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible) tryPlay()
      else v.pause()
    })
    io.observe(v)
    const onVis = () => (document.hidden ? v.pause() : tryPlay())
    document.addEventListener('visibilitychange', onVis)

    v.load()
    tryPlay()
    return () => { removeGesture(); io.disconnect(); document.removeEventListener('visibilitychange', onVis) }
  }, [hasVideo])

  return (
    <section className={`hero${entered ? ' is-in' : ''}`} aria-labelledby="hero-title">
      <img
        className="hero__media"
        src={HERO.poster.src}
        srcSet={HERO.poster.srcSet}
        sizes="100vw"
        alt=""
        fetchPriority="high"
      />
      {hasVideo && !reduce && (
        <video
          ref={videoRef}
          className="hero__media hero__video"
          src={mobile ? HERO.videoMobile : HERO.video}
          autoPlay muted loop playsInline preload="auto"
          disablePictureInPicture
          disableRemotePlayback
          aria-hidden="true"
          tabIndex={-1}
          onError={() => setHasVideo(false)}
          onPlaying={(e) => e.currentTarget.classList.add('is-ready')}
        />
      )}
      <div className="hero__shade" />
      <div className="hero__glow" aria-hidden="true" />

      <div className="wrap hero__content">
        <Lockup className="lockup--hero e1" />
        <p className="eyebrow e1">{HERO.eyebrow}</p>
        <h1 id="hero-title" className="hero__title">
          <span className="e2">{HERO.title[0]}</span>
          <span className="e3 outline">{HERO.title[1]}</span>
        </h1>
        <p className="hero__lead e4">{HERO.lead}</p>
        <ul className="hero__facts e4">
          {HERO.facts.map((f) => (
            <li key={f.k}><strong>{f.k}</strong><span>{f.v}</span></li>
          ))}
        </ul>
        <div className="hero__actions e5">
          <a href="#registrati" className="btn">Registrati ora</a>
          <a href="#evento" className="btn btn--ghost">Scopri l'evento</a>
        </div>
      </div>

      <div className="countdown e5" role="timer" aria-label={`Mancano ${t.d} giorni a mezzanotte`}>
        {[
          [t.d, 'giorni'],
          [t.h, 'ore'],
          [t.m, 'min'],
          [t.s, 'sec'],
        ].map(([v, l]) => (
          <div key={l}><b>{pad(v)}</b><span>{l}</span></div>
        ))}
      </div>
    </section>
  )
}
