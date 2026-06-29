import './Nav.css'

export default function Nav() {
  return (
    <header className="nav">
      <div className="wrap nav__inner">
        <a href="#top" className="btn nav__mark">Home</a>
        <nav className="nav__links" aria-label="Primary">
          <a href="#experience" className="mono-label">Experience</a>
          <a href="#collection" className="mono-label">Certs</a>
          <a href="#contact" className="mono-label">Contact</a>
          <a href="https://drive.google.com/file/d/1RJY73s80VC0BnGFs1eER3Z88UPvlJTyX/view?usp=sharing" className="btn nav__resume" target="_blank" rel="noreferrer">Resume ↓</a>
        </nav>
      </div>
    </header>
  )
}
