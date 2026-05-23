import { useEffect } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Tech from './components/Tech'
import Journey from './components/Journey'
import Contact from './components/Contact'
import Cursor from './components/Cursor'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      smoothWheel: true,
    })

    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)
  }, [])

  return (
    <div className="bg-[#050816] text-white overflow-hidden">
      <Cursor />
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Tech />
      <Journey />
      <Contact />
    </div>
  )
}