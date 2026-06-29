import Background from './components/Background.jsx'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import StatStrip from './components/StatStrip.jsx'
import Experience from './components/Experience.jsx'
import CertVault from './components/CertVault.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import Reveal from './components/Reveal.jsx'
import StageDivider from './components/StageDivider.jsx'
import CursorTrail from './components/CursorTrail.jsx'
import SectionNav from './components/SectionNav.jsx'
import BackToTop from './components/BackToTop.jsx'

export default function App() {
  return (
    <>
      <SectionNav />
      <BackToTop />
      <CursorTrail />
      <Background />
      <Nav />
      <main>
        <Reveal as="section" id="top">
          <Hero />
        </Reveal>
        <StatStrip />
        <StageDivider label="[ STAGE 01 COMPLETE · LOADING NEXT STAGE... ]" />
        <Reveal as="section" id="experience">
          <Experience />
        </Reveal>
        <StageDivider label="[ STAGE 02 COMPLETE · LOADING NEXT STAGE... ]" />
        <Reveal as="section" id="collection">
          <CertVault />
        </Reveal>
        <StageDivider label="[ STAGE 03 COMPLETE · FINAL STAGE ]" />
        <Reveal as="section" id="contact">
          <Contact />
        </Reveal>
      </main>
      <Footer />
    </>
  )
}
