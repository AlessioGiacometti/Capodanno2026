import { useEffect, useState } from 'react'

// Barra fissa in basso solo su telefono: compare dopo l'hero, sparisce sul modulo.
export default function MobileBar() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const form = document.getElementById('registrati')
    let formVisible = false
    const io = new IntersectionObserver(([e]) => { formVisible = e.isIntersecting; onScroll() }, { threshold: 0.05 })
    if (form) io.observe(form)
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.7 && !formVisible)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { io.disconnect(); window.removeEventListener('scroll', onScroll) }
  }, [])

  return (
    <div className={`mbar${show ? ' is-on' : ''}`} aria-hidden={!show}>
      <div className="mbar__txt"><b>DAYOFF × Random Chic</b><span>31.12 – 02.01 · Lizzano in Belvedere</span></div>
      <a href="#registrati" className="btn btn--sm" tabIndex={show ? 0 : -1}>Registrati</a>
    </div>
  )
}
