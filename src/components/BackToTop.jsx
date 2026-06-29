import { useEffect, useState } from 'react'
import './BackToTop.css'

export default function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const experienceEl = document.getElementById('experience')

    const update = () => {
      const threshold = experienceEl ? experienceEl.offsetTop : 400
      setVisible(window.scrollY >= threshold)
    }

    window.addEventListener('scroll', update, { passive: true })
    update()
    return () => window.removeEventListener('scroll', update)
  }, [])

  return (
    <a
      href="#top"
      className={`back-to-top mono-label ${visible ? 'back-to-top--visible' : ''}`}
      aria-label="Back to top"
    >
      ↑
    </a>
  )
}
