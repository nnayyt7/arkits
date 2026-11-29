import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import logo from '../../assets/brand/logo.webp'
import glowTerracotta from '../../assets/decor/glow-terracotta.webp'
import glowOlive from '../../assets/decor/glow-olive.webp'
import glowWalnut from '../../assets/decor/glow-walnut.webp'
import { logoParts } from '../../data/content'
import { RevealText } from '../common/Reveal'
import './LogoMeaning.css'

const glows = { terracotta: glowTerracotta, olive: glowOlive, walnut: glowWalnut }
const ease = [0.22, 1, 0.36, 1]

export default function LogoMeaning() {
  const [active, setActive] = useState(0)
  const [auto, setAuto] = useState(true)
  const part = logoParts[active]

  // ganti otomatis sampai pengunjung memilih sendiri
  useEffect(() => {
    if (!auto) return
    const t = setInterval(() => setActive((a) => (a + 1) % logoParts.length), 5200)
    return () => clearInterval(t)
  }, [auto])

  const pick = (i) => {
    setAuto(false)
    setActive(i)
  }

  return (
    <section id="logo" className="logo">
      <div className="wrap logo__grid">
        <div className="logo__head">
          <RevealText lines={['What’s in', 'the logo?']} className="logo__title" />
          <p className="logo__hint">Pilih satu bagian, atau ketuk langsung di logonya.</p>
        </div>

        <div className="logo__stage">
          <AnimatePresence mode="popLayout">
            <motion.img
              key={part.glow}
              src={glows[part.glow]}
              alt=""
              className="logo__glow"
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.2 }}
              transition={{ duration: 0.9, ease }}
              aria-hidden="true"
            />
          </AnimatePresence>

          <div className="logo__frame">
            <img src={logo} alt="Logo ARKITS" className="logo__img logo__img--dim" />
            <motion.div
              className="logo__lit"
              animate={{ '--x': `${part.spot.x}%`, '--y': `${part.spot.y}%`, '--r': `${part.spot.r}%` }}
              transition={{ duration: 0.9, ease }}
              aria-hidden="true"
            >
              <img src={logo} alt="" className="logo__img" />
            </motion.div>
            {logoParts.map((p, i) => (
              <button
                key={p.id}
                className="logo__hotspot"
                style={{ left: `${p.spot.x}%`, top: `${p.spot.y}%` }}
                onClick={() => pick(i)}
                aria-label={`Lihat makna ${p.name}`}
              >
                <span className={i === active ? 'is-active' : ''} />
              </button>
            ))}
          </div>
        </div>

        <div className="logo__info">
          <div className="logo__tabs" role="tablist" aria-label="Bagian logo">
            {logoParts.map((p, i) => (
              <button
                key={p.id}
                role="tab"
                aria-selected={i === active}
                className={`logo__tab ${i === active ? 'is-active' : ''}`}
                onClick={() => pick(i)}
              >
                {p.name}
                {i === active && auto && (
                  <motion.i
                    className="logo__timer"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 5.2, ease: 'linear' }}
                  />
                )}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={part.id}
              className="logo__card"
              role="tabpanel"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.5, ease }}
            >
              <h3>{part.name}</h3>
              <p>{part.text}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
