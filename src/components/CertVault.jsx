import { useState } from 'react'
import { certs } from '../data/certs.js'
import CertCard from './CertCard.jsx'
import './CertVault.css'

const DRAWERS = [
  {
    key: 'certification',
    label: 'Certifications',
    sublabel: 'Exam-based · May require renewal',
  },
  {
    key: 'certificate',
    label: 'Certificates',
    sublabel: 'Course completion · Training proof',
  },
]

function Drawer({ label, sublabel, items }) {
  const [open, setOpen] = useState(true)
  const earned = items.filter((c) => c.earned).length
  const pad = (n) => String(n).padStart(2, '0')
  const pct = items.length ? Math.round((earned / items.length) * 100) : 0

  return (
    <div className={`drawer ${open ? 'drawer--open' : ''}`}>
      <button
        className="drawer__trigger"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        <div className="drawer__trigger-left">
          <span className="drawer__accent" aria-hidden="true" />
          <div>
            <span className="drawer__label">{label}</span>
            <span className="drawer__sublabel mono-label">{sublabel}</span>
          </div>
        </div>
        <div className="drawer__trigger-right">
          <span className="drawer__count mono-label">
            {pad(earned)}<span className="drawer__count-sep">/</span>{pad(items.length)}
          </span>
          <span className="drawer__toggle mono-label" aria-hidden="true">
            {open ? '[ CLOSE ]' : '[ OPEN ]'}
          </span>
        </div>
      </button>

      <div className="drawer__body">
        <div className="drawer__body-inner">
          <div className="drawer__xp">
            <div className="drawer__xp-meta mono-label">
              <span>XP PROGRESS</span>
              <span>{pct}%</span>
            </div>
            <div className="drawer__xp-track" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
              <div className="drawer__xp-fill" style={{ width: `${pct}%` }} />
            </div>
          </div>

          <ul className="vault__grid">
            {items.map((cert, i) => (
              <CertCard key={cert.id} cert={cert} index={i} />
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

export default function CertVault() {
  return (
    <section className="vault">
      <div className="wrap">
        <div className="vault__head">
          <h2 className="vault__title">
            <span>The</span>
            <span>Collection</span>
          </h2>
          <p className="vault__subtitle mono-label">
            Two drawers. Click to open.
          </p>
        </div>

        <div className="vault__drawers">
          {DRAWERS.map(({ key, label, sublabel }) => (
            <Drawer
              key={key}
              label={label}
              sublabel={sublabel}
              items={certs.filter((c) => c.type === key)}
            />
          ))}
        </div>

        <p className="vault__footnote mono-label">
          Locked slots are reserved. They open when the cert is earned.
        </p>
      </div>
    </section>
  )
}
