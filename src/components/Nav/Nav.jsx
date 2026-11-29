import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from 'framer-motion'
import logo from '../../assets/brand/logo.webp'
import hornbill from '../../assets/brand/hornbill.webp'
import { nav } from '../../data/content'
import { scrollToId, lockScroll } from '../../hooks/useLenis'
import './Nav.css'

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  const { scrollYProgress, scrollY } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })
  const birdX = useTransform(progress, (v) => `calc(${v * 100}% - ${v * 26}px)`)

  useEffect(() => scrollY.on('change', (v) => setSolid(v > 40)), [scrollY])

  useEffect(() => {
    lockScroll(open)
  }, [open])

  const go = (id) => {
    setOpen(false)
    setTimeout(() => scrollToId(id), open ? 350 : 0)
  }

  return (
    <>
      <header className={`nav ${solid ? 'nav--solid' : ''} ${open ? 'nav--open' : ''}`}>
        <div className="nav__inner">
          <button className="nav__brand" onClick={() => go('top')} aria-label="Kembali ke atas">
            <img src={logo} alt="" />
            <span>ARKITS</span>
          </button>

          <nav className="nav__links" aria-label="Navigasi utama">
            {nav.map((n) => (
              <button key={n.id} onClick={() => go(n.id)}>
                {n.label}
              </button>
            ))}
          </nav>

          <button
            className={`nav__burger ${open ? 'is-open' : ''}`}
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label={open ? 'Tutup menu' : 'Buka menu'}
          >
            <span />
            <span />
          </button>
        </div>

        {/* progres scroll: dahan dengan enggang yang ikut berjalan */}
        <div className="nav__branch" aria-hidden="true">
          <motion.div className="nav__branch-fill" style={{ scaleX: progress }} />
          <motion.img src={hornbill} alt="" className="nav__bird" style={{ left: birdX }} />
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="menu"
            initial={{ clipPath: 'circle(0% at 100% 0%)' }}
            animate={{ clipPath: 'circle(150% at 100% 0%)' }}
            exit={{ clipPath: 'circle(0% at 100% 0%)' }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          >
            <ul>
              {nav.map((n, i) => (
                <motion.li
                  key={n.id}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 + i * 0.06 }}
                >
                  <button onClick={() => go(n.id)}>{n.label}</button>
                </motion.li>
              ))}
            </ul>
            <p className="menu__foot">@arekutim.its</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
