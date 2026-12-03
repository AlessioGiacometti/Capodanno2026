import { useEffect, useState } from 'react'
import Lockup from './Logo.jsx'
import { NAV } from '../content.js'

export default function Nav() {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open)
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const close = () => setOpen(false)

  return (
    <header className={`nav${solid || open ? ' is-solid' : ''}`}>
      <div className="wrap nav__inner">
        <a href="#top" className="nav__logo" aria-label="DAY OFF × Random Chic, torna su" onClick={close}>
          <Lockup className="lockup--nav" />
        </a>
        <nav id="menu" className={`nav__links${open ? ' is-open' : ''}`} aria-label="Sezioni">
          {NAV.map((l) => (
            <a key={l.href} href={l.href} onClick={close}>{l.label}</a>
          ))}
          <a href="#registrati" className="btn btn--sm" onClick={close}>Registrati</a>
        </nav>
        <button
          className="nav__toggle"
          aria-expanded={open}
          aria-controls="menu"
          aria-label={open ? 'Chiudi il menu' : 'Apri il menu'}
          onClick={() => setOpen((o) => !o)}
        >
          <span /><span />
        </button>
      </div>
    </header>
  )
}
