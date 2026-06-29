import { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import SpawnLocation from './SpawnLocation.jsx'
import './Hero.css'

const CARDS = [
  {
    id: 'pepe',
    src: '/pepe.png',
    alt: 'Pepe',
    label: 'Governance Noob',
    footer: ['UNLOCKED: 2026', 'EDITION: GOVERNANCE', 'SERIES 01', 'CARD NO. 001 — AAB'],
  },
  {
    id: 'movie',
    src: '/movie.jpg',
    alt: 'Movie',
    label: 'Film Enjoyer',
    footer: ['GENRE: THRILLER', 'RATING: ★★★★☆', 'SERIES 02', 'CARD NO. 002 — AAB'],
  },
  {
    id: 'freshgrad',
    src: '/freshgrad.jpg',
    alt: 'Fresh Grad',
    label: 'Fresh Graduate',
    footer: ['CLASS OF: 2025', 'STATUS: EMPLOYED', 'SERIES 03', 'CARD NO. 003 — AAB'],
  },
  {
    id: 'anime',
    src: '/anime.jpg',
    alt: 'Anime',
    label: 'Anime Enjoyer',
    footer: ['GENRE: VARIED', 'COMPLETED: 100+', 'SERIES 04', 'CARD NO. 004 — AAB'],
  },
  {
    id: 'league',
    src: '/league.png',
    alt: 'League',
    label: 'ARAM Retiree',
    footer: ['RANK: HIDDEN', 'ROLE: SUPPORT', 'SERIES 05', 'CARD NO. 005 — AAB'],
  },
]

function CardFace({ card }) {
  return (
    <div className="hero__card-inner">
      <div className="hero__card-label mono-label">{card.label}</div>
      <div className="hero__card-img-wrap">
        <img src={card.src} alt={card.alt} className="hero__frog" />
      </div>
      <div className="hero__card-footer mono-label">
        {card.footer.map(f => <span key={f}>{f}</span>)}
      </div>
    </div>
  )
}

export default function Hero() {
  const [active, setActive] = useState(0)
  const [zoomed, setZoomed] = useState(false)
  const [cycleKey, setCycleKey] = useState(0)
  const card = CARDS[active]

  useEffect(() => {
    if (zoomed) return
    const id = setInterval(() => {
      setActive(prev => (prev + 1) % CARDS.length)
    }, 8000)
    return () => clearInterval(id)
  }, [zoomed, cycleKey])

  function pickCard(i) {
    setActive(i)
    setCycleKey(k => k + 1)
  }

  useEffect(() => {
    if (!zoomed) return
    const onKey = (e) => { if (e.key === 'Escape') setZoomed(false) }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [zoomed])

  return (
    <section className="hero">
      <div className="wrap">
        <p className="mono-label hero__eyebrow">
          <span className="hero__eyebrow-ping">◆</span> STATUS: ACTIVE · IT GOVERNANCE &amp; SECURITY<span className="hero__eyebrow-cursor">_</span>
        </p>

        <div className="hero__row">
          <h1 className="hero__name" aria-label="Armand Angelo Barrios">
            <span>Armand</span>
            <span>Angelo</span>
            <span className="hero__name--outline">Barrios</span>
          </h1>

          <div className="hero__deck">
            <div
              className="hero__card"
              onClick={() => setZoomed(true)}
              role="button"
              tabIndex={0}
              aria-label={`View ${card.label} card`}
              onKeyDown={e => e.key === 'Enter' && setZoomed(true)}
            >
              <CardFace key={card.id} card={card} />
            </div>

            <div className="hero__switcher" role="group" aria-label="Card selector">
              {CARDS.map((c, i) => (
                <button
                  key={c.id}
                  className={`hero__switcher-btn mono-label${i === active ? ' hero__switcher-btn--active' : ''}`}
                  onClick={() => pickCard(i)}
                  aria-label={c.label}
                >
                  {String(i + 1).padStart(2, '0')}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="hero__foot">
          <div className="hero__bio">
            <div className="hero__bio-header mono-label">
              <span>◆ Player Bio</span>
              <span className="hero__bio-id">AAB · 001</span>
            </div>

            <div className="hero__bio-body">
              <p className="hero__bio-intro">Hi, I'm Armand.</p>
              <p className="hero__bio-text">
                I spend my weekdays making governance a little less painful and a little more useful.
              </p>
              <p className="hero__bio-flavor">
                The rest of the time, I'm watching anime, losing track of time in internet rabbit holes, or falling asleep to a bald guy pretending to cut my hair.
              </p>
            </div>

            <div className="hero__bio-footer mono-label">
              <span>CLASS · IT Governance</span>
              <span>FACTION · PDAX</span>
            </div>
          </div>

          <SpawnLocation />
        </div>
      </div>

      {zoomed && createPortal(
        <div
          className="hero__zoom-backdrop"
          onClick={() => setZoomed(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Card zoom view"
        >
          <div className="hero__zoom-card" onClick={e => e.stopPropagation()}>
            <CardFace card={card} />
          </div>
        </div>,
        document.body
      )}
    </section>
  )
}
