import { certs } from '../data/certs.js'
import './StatStrip.css'

export default function StatStrip() {
  const earned = certs.filter((c) => c.earned).length
  const locked = certs.filter((c) => !c.earned).length

  return (
    <div className="stat-strip">
      <div className="wrap stat-strip__inner">
        <div className="stat-strip__item">
          <span className="stat-strip__num mono-label">{String(earned).padStart(2, '0')}</span>
          <span className="stat-strip__label mono-label">Certs Earned</span>
        </div>
        <div className="stat-strip__divider" aria-hidden="true" />
        <div className="stat-strip__item">
          <span className="stat-strip__num mono-label">{String(locked).padStart(2, '0')}</span>
          <span className="stat-strip__label mono-label">Locked</span>
        </div>
        <div className="stat-strip__divider" aria-hidden="true" />
        <div className="stat-strip__item">
          <span className="stat-strip__num mono-label">02</span>
          <span className="stat-strip__label mono-label">Roles</span>
        </div>
        <div className="stat-strip__divider" aria-hidden="true" />
        <div className="stat-strip__item">
          <span className="stat-strip__num mono-label">EST.</span>
          <span className="stat-strip__label mono-label">2023</span>
        </div>
        <div className="stat-strip__divider" aria-hidden="true" />
        <div className="stat-strip__item">
          <span className="stat-strip__num mono-label">SPEC.</span>
          <span className="stat-strip__label mono-label">IT Governance</span>
        </div>
      </div>
    </div>
  )
}
