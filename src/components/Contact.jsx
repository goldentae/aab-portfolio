import { contacts } from '../data/certs.js'
import './Contact.css'

export default function Contact() {
  return (
    <section className="contact">
      <div className="wrap">
        <h2 className="contact__title">
          <span>Get in</span>
          <span>Touch</span>
        </h2>

        <ul className="contact__list">
          {contacts.map(({ label, value, href }) => (
            <li key={label}>
              <a
                className="contact__row"
                href={href}
                target={href.startsWith('mailto') ? undefined : '_blank'}
                rel="noreferrer"
              >
                <span className="mono-label">{label}</span>
                <span className="contact__value">{value}</span>
                <span className="contact__arrow" aria-hidden="true">→</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
