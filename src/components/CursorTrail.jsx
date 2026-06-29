import { useEffect, useRef } from 'react'
import './CursorTrail.css'

const TRAIL_SIZE = 14

export default function CursorTrail() {
  const dotsRef = useRef([])
  const frameRef = useRef()
  const positions = useRef(Array.from({ length: TRAIL_SIZE }, () => ({ x: -200, y: -200 })))
  const mouse = useRef({ x: -200, y: -200 })

  useEffect(() => {
    const onMove = (e) => {
      mouse.current = { x: e.clientX, y: e.clientY }
    }

    const update = () => {
      positions.current[0].x += (mouse.current.x - positions.current[0].x) * 0.35
      positions.current[0].y += (mouse.current.y - positions.current[0].y) * 0.35

      for (let i = 1; i < TRAIL_SIZE; i++) {
        positions.current[i].x += (positions.current[i - 1].x - positions.current[i].x) * 0.35
        positions.current[i].y += (positions.current[i - 1].y - positions.current[i].y) * 0.35
      }

      dotsRef.current.forEach((dot, i) => {
        if (!dot) return
        const { x, y } = positions.current[i]
        const scale = 1 - i / TRAIL_SIZE
        dot.style.transform = `translate(${x}px, ${y}px) scale(${scale})`
        dot.style.opacity = `${(1 - i / TRAIL_SIZE) * 0.6}`
      })

      frameRef.current = requestAnimationFrame(update)
    }

    window.addEventListener('mousemove', onMove)
    frameRef.current = requestAnimationFrame(update)

    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(frameRef.current)
    }
  }, [])

  return (
    <div className="cursor-trail" aria-hidden="true">
      {Array.from({ length: TRAIL_SIZE }).map((_, i) => (
        <span key={i} ref={el => dotsRef.current[i] = el} className="cursor-trail__dot" />
      ))}
    </div>
  )
}
