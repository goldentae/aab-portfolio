import useReveal from '../hooks/useReveal.js'
import './Experience.css'

const entries = [
  {
    id: '01',
    company: 'Philippine Digital Asset Exchange, Inc.',
    abbr: 'PDAX',
    role: 'Associate, IT Governance',
    period: 'Feb 2026 — Present',
    status: 'active',
    tag: 'ACTIVE',
  },
  {
    id: '02',
    company: 'Cerebro Solutions Inc.',
    role: 'IT Intern',
    period: 'Apr 2025 — Jul 2025',
    status: 'completed',
    tag: 'COMPLETED',
  },
]

function ExpCard({ entry, index }) {
  const [ref, active] = useReveal({ once: true, rootMargin: '-5% 0px -5% 0px' })

  return (
    <li
      ref={ref}
      className={`exp__entry reveal ${active ? 'reveal--in' : ''} exp__entry--${entry.status}`}
      style={{ transitionDelay: `${index * 0.15}s` }}
    >
      <div className="exp__node">
        <span className="exp__node-id mono-label">{entry.id}</span>
        <div className="exp__node-dot" />
      </div>

      <div className="exp__card">
        <div className="exp__card-header">
          <div className="exp__card-meta mono-label">
            <span className="exp__period">{entry.period}</span>
            <span className={`exp__badge mono-label exp__badge--${entry.status}`}>
              {entry.status === 'active' && <span className="exp__pulse" />}
              {entry.tag}
            </span>
          </div>
        </div>

        <div className="exp__card-body">
          <h3 className="exp__company">{entry.company}</h3>
          {entry.abbr && <span className="exp__abbr mono-label">{entry.abbr}</span>}
          <p className="exp__role mono-label">{entry.role}</p>
        </div>
      </div>
    </li>
  )
}

export default function Experience() {
  return (
    <section className="exp">
      <div className="wrap">
        <div className="exp__head">
          <h2 className="exp__title">
            <span>Field</span>
            <span>Log</span>
          </h2>
          <p className="exp__counter mono-label" aria-label={`${entries.length} entries`}>
            <span className="exp__counter-num">0{entries.length}</span>
            <span className="exp__counter-sep">/</span>
            <span>Entries</span>
          </p>
        </div>

        <div className="exp__latest mono-label" aria-hidden="true">
          ◆ LATEST
        </div>

        <ul className="exp__list">
          {entries.map((entry, i) => (
            <ExpCard key={entry.id} entry={entry} index={i} />
          ))}
        </ul>

      </div>
    </section>
  )
}
