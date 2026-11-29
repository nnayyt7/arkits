import { useState } from 'react'
import { useLenis } from './hooks/useLenis'
import Loader from './components/Loader/Loader'
import Nav from './components/Nav/Nav'
import Hero from './components/Hero/Hero'
import Marquee from './components/Marquee/Marquee'
import NameMeaning from './components/NameMeaning/NameMeaning'
import LogoMeaning from './components/LogoMeaning/LogoMeaning'
import ComingSoon from './components/ComingSoon/ComingSoon'
import GetToKnow from './components/GetToKnow/GetToKnow'
import Divisions from './components/Divisions/Divisions'
import Recruitment from './components/Recruitment/Recruitment'
import Footer from './components/Footer/Footer'

export default function App() {
  const [ready, setReady] = useState(false)
  useLenis()

  return (
    <>
      <Loader onDone={() => setReady(true)} />
      <Nav />
      <main>
        <Hero ready={ready} />
        <Marquee />
        <NameMeaning />
        <LogoMeaning />
        <ComingSoon />
        <GetToKnow />
        <Divisions />
        <Recruitment />
      </main>
      <Footer />
      <div className="grain" aria-hidden="true" />
    </>
  )
}
