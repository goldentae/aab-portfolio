import { useState, useEffect } from 'react'
import './SpawnLocation.css'

function usePHTime() {
  const [time, setTime] = useState(() =>
    new Date().toLocaleTimeString('en-PH', { timeZone: 'Asia/Manila', hour12: true, hour: '2-digit', minute: '2-digit', second: '2-digit' })
  )
  useEffect(() => {
    const id = setInterval(() => {
      setTime(new Date().toLocaleTimeString('en-PH', { timeZone: 'Asia/Manila', hour12: true, hour: '2-digit', minute: '2-digit', second: '2-digit' }))
    }, 1000)
    return () => clearInterval(id)
  }, [])
  return time
}

export default function SpawnLocation() {
  const time = usePHTime()

  return (
    <div className="spawn">
      <div className="spawn__header mono-label">
        <span>◆ Spawn Location</span>
        <span className="spawn__ping">● ONLINE</span>
      </div>

      <div className="spawn__body">
        <p className="spawn__city">Imus, Cavite</p>
        <p className="spawn__country">Philippines</p>

        <ul className="spawn__stats">
          <li className="spawn__stat">
            <span className="spawn__key mono-label">LOCAL TIME</span>
            <span className="spawn__val spawn__val--time">{time}</span>
          </li>
          <li className="spawn__stat">
            <span className="spawn__key mono-label">TIMEZONE</span>
            <span className="spawn__val">PHT · UTC+8</span>
          </li>
          <li className="spawn__stat">
            <span className="spawn__key mono-label">REGION</span>
            <span className="spawn__val">Southeast Asia</span>
          </li>
        </ul>
      </div>

      <div className="spawn__footer mono-label">
        <span>HOURS · 9AM - 6PM PHT</span>
        <span>CONTRACT · FULL-TIME</span>
      </div>
    </div>
  )
}
