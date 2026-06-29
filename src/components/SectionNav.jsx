import { useState, useEffect } from 'react'
import './SectionNav.css'

const SECTIONS = [
  { id: 'top',        label: 'HERO' },
  { id: 'experience', label: 'FIELD LOG' },
  { id: 'collection', label: 'CERT VAULT' },
  { id: 'contact',    label: 'CONTACT' },
]

export default function SectionNav() {
  const [active, setActive] = useState('top')

  useEffect(() => {
    const onScroll = () => {
      const scrollY = window.scrollY
      const windowH = window.innerHeight
      const docH = document.documentElement.scrollHeight

      if (scrollY + windowH >= docH - 80) {
        setActive('contact')
        return
      }

      let current = SECTIONS[0].id
      for (const { id } of SECTIONS) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= windowH * 0.45) {
          current = id
        }
      }
      setActive(current)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className="secnav" aria-label="Section navigation">
      {SECTIONS.map(({ id, label }, i) => (
        <a
          key={id}
          href={`#${id}`}
          className={`secnav__item${active === id ? ' secnav__item--active' : ''}`}
          aria-label={`Go to ${label}`}
        >
          <span className="secnav__label mono-label">{label}</span>
          <span className="secnav__dot" />
          {i < SECTIONS.length - 1 && <span className="secnav__connector" aria-hidden="true" />}
        </a>
      ))}
    </nav>
  )
}
