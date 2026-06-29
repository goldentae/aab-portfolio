import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import './CertModal.css'

function Modal({ cert, onClose }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  const typeLabel = cert.type === 'certificate' ? 'Certificate' : 'Certification'

  return (
    <div className="cmi" onClick={onClose} role="dialog" aria-modal="true" aria-label={cert.name}>
      <div className="cmi__card" onClick={(e) => e.stopPropagation()}>

        <div className="cmi__card-header mono-label">
          <span>{cert.id}</span>
          <span className="cmi__card-date">{cert.date ? `Earned ${cert.date}` : typeLabel}</span>
        </div>

        <div className="cmi__card-body">
          <h2 className="cmi__card-name">{cert.name}</h2>

          <ul className="cmi__stats">
            <li className="cmi__stat">
              <span className="cmi__stat-key mono-label">ISSUER</span>
              <span className="cmi__stat-val">{cert.issuer}</span>
            </li>
            <li className="cmi__stat">
              <span className="cmi__stat-key mono-label">TYPE</span>
              <span className="cmi__stat-val">{typeLabel}</span>
            </li>
            <li className="cmi__stat">
              <span className="cmi__stat-key mono-label">STATUS</span>
              <span className="cmi__stat-val cmi__verified">● VERIFIED</span>
            </li>
          </ul>

          <p className="cmi__note">{cert.note}</p>

          {cert.credlyUrl && (
            <a className="btn btn--solid cmi__link" href={cert.credlyUrl} target="_blank" rel="noreferrer">
              View on Credly →
            </a>
          )}
        </div>

        <div className="cmi__card-footer mono-label">
          <span>SERIES · {typeLabel.toUpperCase()}</span>
          <span>CARD · {cert.id}</span>
        </div>
      </div>
    </div>
  )
}

export default function CertModal({ cert, onClose }) {
  return createPortal(<Modal cert={cert} onClose={onClose} />, document.body)
}
