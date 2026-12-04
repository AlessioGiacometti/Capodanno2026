import { useRef, useState } from 'react'
import { EVENT, REGISTRATI } from '../content.js'
import { submitRegistration, isMockup } from '../lib/submit.js'

const MAX = EVENT.maxPartecipanti
const emptyGuest = () => ({ nome: '', cognome: '', instagram: '' })

// Accetta "@nome", "nome" o il link del profilo; restituisce "@nome" (vuoto se non compilato)
function normalizeIg(v) {
  const s = String(v || '').trim()
    .replace(/^(https?:\/\/)?(www\.)?instagram\.com\//i, '')
    .replace(/[/?#].*$/, '')
    .replace(/^@+/, '')
    .toLowerCase()
  return s ? '@' + s : ''
}
// Instagram obbligatorio per tutti: vuoto → "mancante", formato sbagliato → "non valido"
const igErr = (v) => (!v.trim() ? 'Inserisci il profilo Instagram' : /^@[a-z0-9._]{1,30}$/.test(normalizeIg(v)) ? null : 'Profilo non valido')

function validate(f) {
  const e = {}
  if (!f.nome.trim()) e.nome = 'Inserisci il nome'
  if (!f.cognome.trim()) e.cognome = 'Inserisci il cognome'
  const tel = f.cellulare.replace(/[\s.-]/g, '')
  if (!/^\+?\d{8,15}$/.test(tel)) e.cellulare = 'Numero non valido'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = 'Email non valida'
  if (igErr(f.instagram)) e.instagram = igErr(f.instagram)
  f.ospiti.forEach((g, i) => {
    if (!g.nome.trim()) e[`ospiti.${i}.nome`] = 'Nome mancante'
    if (!g.cognome.trim()) e[`ospiti.${i}.cognome`] = 'Cognome mancante'
    if (igErr(g.instagram)) e[`ospiti.${i}.instagram`] = igErr(g.instagram)
  })
  if (!f.privacy) e.privacy = 'Serve il consenso per registrarti'
  return e
}

function Field({ label, name, error, className = "", ...props }) {
  return (
    <label className={`field${className ? ' ' + className : ''}${error ? ' is-error' : ''}`}>
      <span>{label}</span>
      <input name={name} aria-invalid={!!error} aria-describedby={error ? `${name}-err` : undefined} {...props} />
      {error && <small id={`${name}-err`} className="field__err">{error}</small>}
    </label>
  )
}

export default function RegistrationForm() {
  const [f, setF] = useState({ nome: '', cognome: '', cellulare: '', email: '', instagram: '', partecipanti: 1, ospiti: [], privacy: false, sito: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | done | error
  const [msg, setMsg] = useState('')
  const formRef = useRef(null)

  const set = (k) => (e) => {
    const v = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    setF((p) => ({ ...p, [k]: v }))
    if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }))
  }

  const setCount = (n) => {
    const c = Math.min(MAX, Math.max(1, Number(n) || 1))
    setF((p) => {
      const ospiti = p.ospiti.slice(0, c - 1)
      while (ospiti.length < c - 1) ospiti.push(emptyGuest())
      return { ...p, partecipanti: c, ospiti }
    })
  }

  const setGuest = (i, k) => (e) => {
    const v = e.target.value
    setF((p) => ({ ...p, ospiti: p.ospiti.map((g, j) => (j === i ? { ...g, [k]: v } : g)) }))
    const key = `ospiti.${i}.${k}`
    if (errors[key]) setErrors((p) => ({ ...p, [key]: undefined }))
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    if (f.sito) return // honeypot anti-spam
    const errs = validate(f)
    setErrors(errs)
    if (Object.keys(errs).length) {
      setMsg('Controlla i campi evidenziati.')
      setStatus('error')
      // dopo il render: porta il telefono sul primo campo sbagliato
      requestAnimationFrame(() => {
        const first = formRef.current?.querySelector('[aria-invalid="true"]')
        first?.scrollIntoView({ behavior: 'smooth', block: 'center' })
        first?.focus({ preventScroll: true })
      })
      return
    }
    setStatus('sending'); setMsg('')
    try {
      await submitRegistration({
        nome: f.nome.trim(),
        cognome: f.cognome.trim(),
        cellulare: f.cellulare.trim(),
        email: f.email.trim().toLowerCase(),
        instagram: normalizeIg(f.instagram),
        partecipanti: f.partecipanti,
        ospiti: f.ospiti.map((g) => ({ nome: g.nome.trim(), cognome: g.cognome.trim(), instagram: normalizeIg(g.instagram) })),
      })
      setStatus('done')
      requestAnimationFrame(() => document.getElementById('registrati')?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
    } catch (err) {
      setStatus('error')
      setMsg('Invio non riuscito. Riprova tra poco o scrivici su Instagram.')
    }
  }

  return (
    <section className="section section--form" id="registrati" aria-labelledby="reg-t">
      <div className="star star--form" aria-hidden="true" />
      <div className="wrap split split--form">
        <div className="form-intro">
          <p className="eyebrow">{REGISTRATI.eyebrow}</p>
          <h2 id="reg-t" className="title">
            <span className="line">{REGISTRATI.title[0]}</span>
            <span className="line">{REGISTRATI.title[1]}</span>
          </h2>
          <p className="lead">{REGISTRATI.lead}</p>
        </div>

        {status === 'done' ? (
          <div className="form is-done" role="status">
            <div className="done__mark" aria-hidden="true">
              <span className="done__sparks">
                {Array.from({ length: 10 }, (_, i) => <i key={i} style={{ '--a': `${i * 36}deg` }} />)}
              </span>
              <svg viewBox="0 0 96 96">
                <circle className="done__disc" cx="48" cy="48" r="44" />
                <circle className="done__ring" cx="48" cy="48" r="44" pathLength="1" />
                <path className="done__tick" d="M29 49.5 L42.5 63 L68 35" pathLength="1" />
              </svg>
            </div>
            <p className="done__title">{REGISTRATI.doneTitle}</p>
            <p className="lead lead--center">{REGISTRATI.doneText}</p>
            <p className="done__who">
              {f.nome} {f.cognome}{f.ospiti.length > 0 && ` + ${f.ospiti.length}`}
            </p>
            {isMockup && <p className="done__mock">Modalità mockup: dati salvati solo nel browser.</p>}
          </div>
        ) : (
          <form ref={formRef} className="form" onSubmit={onSubmit} noValidate>
            <fieldset>
              <legend>I tuoi dati</legend>
              <div className="row">
                <Field label="Nome *" name="nome" autoComplete="given-name" autoCapitalize="words" value={f.nome} onChange={set('nome')} error={errors.nome} />
                <Field label="Cognome *" name="cognome" autoComplete="family-name" autoCapitalize="words" value={f.cognome} onChange={set('cognome')} error={errors.cognome} />
              </div>
              <div className="row">
                <Field label="Cellulare *" name="cellulare" type="tel" inputMode="tel" autoComplete="tel" placeholder="+39 333 123 4567" value={f.cellulare} onChange={set('cellulare')} error={errors.cellulare} />
                <Field label="Email *" name="email" type="email" inputMode="email" autoComplete="email" autoCapitalize="none" spellCheck={false} value={f.email} onChange={set('email')} error={errors.email} />
              </div>
              <Field label="Instagram *" name="instagram" autoComplete="off" autoCapitalize="none" autoCorrect="off" spellCheck={false} placeholder="@tuoprofilo" value={f.instagram} onChange={set('instagram')} error={errors.instagram} />

              <div className="field field--qty">
                <span id="qty-l">Quanti siete, tu compreso? *</span>
                <div className="qty" role="group" aria-labelledby="qty-l">
                  <button type="button" className="qty__btn" onClick={() => setCount(f.partecipanti - 1)} disabled={f.partecipanti <= 1} aria-label="Una persona in meno">−</button>
                  <input
                    type="number" inputMode="numeric" min="1" max={MAX} aria-labelledby="qty-l"
                    value={f.partecipanti} onChange={(e) => setCount(e.target.value)}
                  />
                  <button type="button" className="qty__btn" onClick={() => setCount(f.partecipanti + 1)} disabled={f.partecipanti >= MAX} aria-label="Una persona in più">+</button>
                </div>
              </div>
            </fieldset>

            {f.ospiti.length > 0 && (
              <fieldset className="guests">
                <legend>Chi viene con te</legend>
                {f.ospiti.map((g, i) => (
                  <div className="guest" key={i}>
                    <span className="guest__n">{i + 2}</span>
                    <Field label={`Nome persona ${i + 2}`} placeholder="Nome" name={`ospiti.${i}.nome`} autoComplete="off" autoCapitalize="words" value={g.nome} onChange={setGuest(i, 'nome')} error={errors[`ospiti.${i}.nome`]} />
                    <Field label={`Cognome persona ${i + 2}`} placeholder="Cognome" name={`ospiti.${i}.cognome`} autoComplete="off" autoCapitalize="words" value={g.cognome} onChange={setGuest(i, 'cognome')} error={errors[`ospiti.${i}.cognome`]} />
                    <Field label={`Instagram persona ${i + 2}`} placeholder="@instagram" name={`ospiti.${i}.instagram`} className="guest__ig" autoComplete="off" autoCapitalize="none" autoCorrect="off" spellCheck={false} value={g.instagram} onChange={setGuest(i, 'instagram')} error={errors[`ospiti.${i}.instagram`]} />
                  </div>
                ))}
              </fieldset>
            )}

            {/* honeypot: invisibile agli umani */}
            <input className="hp" tabIndex={-1} autoComplete="off" name="sito" value={f.sito} onChange={set('sito')} aria-hidden="true" />

            <label className={`check${errors.privacy ? ' is-error' : ''}`}>
              <input type="checkbox" checked={f.privacy} onChange={set('privacy')} aria-invalid={!!errors.privacy} />
              <span>{REGISTRATI.privacy}</span>
            </label>

            <button className="btn btn--full" type="submit" disabled={status === 'sending'}>
              {status === 'sending' ? 'Invio in corso…' : f.partecipanti > 1 ? `Registra ${f.partecipanti} persone` : 'Invia la registrazione'}
            </button>
            <p className={`form__msg${status === 'error' ? ' err' : ''}`} role="status" aria-live="polite">{msg}</p>
          </form>
        )}
      </div>
    </section>
  )
}
