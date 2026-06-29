import { useEffect, useRef } from 'react'
import './Background.css'

const STARS = [
  { top: 12, left: 8,  dx: 320, dy: 180,  duration: 5.5, delay: 0,   size: 3 },
  { top: 70, left: 20, dx: 260, dy: -160, duration: 6.5, delay: 1.2, size: 2 },
  { top: 35, left: 60, dx: 300, dy: 200,  duration: 7,   delay: 2.6, size: 4 },
  { top: 85, left: 5,  dx: 380, dy: -240, duration: 8,   delay: 0.8, size: 2 },
  { top: 18, left: 78, dx: 220, dy: 160,  duration: 5,   delay: 3.4, size: 3 },
  { top: 55, left: 40, dx: 340, dy: -120, duration: 9,   delay: 4.1, size: 2 },
  { top: 5,  left: 45, dx: 280, dy: 220,  duration: 6,   delay: 5.5, size: 3 },
  { top: 92, left: 65, dx: 240, dy: -200, duration: 7.5, delay: 2,   size: 4 },
]

export default function Background() {
  const parallaxRef = useRef(null)
  const starsRef = useRef(null)

  useEffect(() => {
    let raf
    const onScroll = () => {
      raf = requestAnimationFrame(() => {
        const y = window.scrollY
        if (parallaxRef.current) {
          parallaxRef.current.style.transform = `translateY(${y * -0.18}px)`
        }
        if (starsRef.current) {
          starsRef.current.style.transform = `translateY(${y * -0.08}px)`
        }
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div className="bg" aria-hidden="true">
      <svg className="bg__svg" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
        <defs>
          <pattern id="dotGrid" x="0" y="0" width="32" height="32" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="2" fill="rgba(10,10,10,0.5)" />
          </pattern>
          <pattern id="vLines" x="0" y="0" width="120" height="10" patternUnits="userSpaceOnUse">
            <rect x="0" y="0" width="1.5" height="10" fill="rgba(10,10,10,0.08)" />
          </pattern>
        </defs>

        <g ref={parallaxRef}>
          <rect className="bg__dots" x="-64" y="-64" width="200%" height="200%" fill="url(#dotGrid)" />
          <rect className="bg__lines" x="-160" y="0" width="200%" height="200%" fill="url(#vLines)" />
        </g>
      </svg>

      <div className="bg__stars" ref={starsRef}>
        {STARS.map((s, i) => (
          <span
            key={i}
            className="star"
            style={{
              top: `${s.top}%`,
              left: `${s.left}%`,
              '--dx': `${s.dx}px`,
              '--dy': `${s.dy}px`,
              '--dur': `${s.duration}s`,
              '--delay': `${s.delay}s`,
              '--size': `${s.size}px`,
            }}
          />
        ))}
      </div>
    </div>
  )
}
