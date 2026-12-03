import { useRef, useState } from 'react'
import { VIDEO } from '../content.js'

// Video ufficiale con audio: non scarica nulla finché non si preme play.
// Su telefono usa la versione 720p, più leggera.
export default function VideoSection() {
  const ref = useRef(null)
  const [playing, setPlaying] = useState(false)
  const mobile = typeof window !== 'undefined' && window.matchMedia('(max-width: 800px)').matches

  const play = () => {
    const v = ref.current
    if (!v) return
    setPlaying(true)
    v.play().catch(() => {})
  }

  return (
    <section className="section section--video" id="video" aria-labelledby="video-t">
      <div className="wrap">
        <p className="eyebrow">{VIDEO.eyebrow}</p>
        <h2 id="video-t" className="title title--md">
          {VIDEO.title.map((l) => <span key={l} className="line">{l}</span>)}
        </h2>
        <div className={`player${playing ? ' is-playing' : ''}`}>
          <video
            ref={ref}
            className="player__video"
            src={mobile ? VIDEO.srcMobile : VIDEO.src}
            poster={VIDEO.poster}
            preload="none"
            playsInline
            controls={playing}
            onPause={(e) => e.currentTarget.ended && setPlaying(false)}
            onEnded={() => setPlaying(false)}
          />
          {!playing && (
            <button type="button" className="player__btn" onClick={play} aria-label={VIDEO.play}>
              <span className="player__icon" aria-hidden="true" />
              <span className="player__label">{VIDEO.play}</span>
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
