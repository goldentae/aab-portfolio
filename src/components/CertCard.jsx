import { useState } from 'react'
import useReveal from '../hooks/useReveal.js'
import CertModal from './CertModal.jsx'
import './CertCard.css'

export default function CertCard({ cert, index = 0 }) {
  const { name, issuer, earned, date, note } = cert
  const [ref, active] = useReveal({ once: true, rootMargin: '-5% 0px -5% 0px' })
  const [inspecting, setInspecting] = useState(false)

  return (
    <>
      <li
        ref={ref}
        className={`cert reveal ${active ? 'reveal--in' : ''} ${earned ? 'cert--earned' : 'cert--locked'}`}
        style={{ transitionDelay: `${index * 0.08}s` }}
        onClick={earned ? () => setInspecting(true) : undefined}
        role={earned ? 'button' : undefined}
        tabIndex={earned ? 0 : undefined}
        onKeyDown={earned ? (e) => { if (e.key === 'Enter' || e.key === ' ') setInspecting(true) } : undefined}
      >
        <div className="cert__top">
          <span className="cert__id">{cert.id}</span>
          <span className="cert__status mono-label">
            {earned ? `Earned ${date}` : 'Locked'}
          </span>
        </div>

        <h3 className="cert__name">{name}</h3>

        <div className="cert__bottom">
          <span className="cert__issuer mono-label">{issuer}</span>
          <p className="cert__note">{note}</p>
        </div>

        {!earned && (
          <div className="cert__locked-overlay mono-label">
            REQUIREMENTS NOT MET
          </div>
        )}
      </li>

      {inspecting && (
        <CertModal cert={cert} onClose={() => setInspecting(false)} />
      )}
    </>
  )
}
