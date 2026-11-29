import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import hornbill from '../../assets/brand/hornbill.webp'
import { divisions } from '../../data/content'
import { RevealText } from '../common/Reveal'
import './Divisions.css'

const ease = [0.22, 1, 0.36, 1]

export default function Divisions() {
  const [open, setOpen] = useState(0)

  return (
    <section id="divisi" className="div">
      <div className="wrap">
        <div className="div__head">
          <RevealText lines={['Division', 'in ARKITS']} className="div__title" />
          <p>
            {divisions.length} divisi menyiapkan INI LHO ITS! 2027 × ARKITS. Buka satu untuk membaca tugasnya.
          </p>
        </div>

        <ul className="div__list">
          {divisions.map((d, i) => {
            const isOpen = open === i
            return (
              <li key={d.name} className={`div__item ${isOpen ? 'is-open' : ''}`}>
                <button
                  className="div__row"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  aria-controls={`div-${i}`}
                >
                  <span className="div__name">{d.name}</span>
                  {d.short && <span className="div__short">{d.short}</span>}
                  <span className="div__icon" aria-hidden="true">
                    <motion.img
                      src={hornbill}
                      alt=""
                      animate={{ rotate: isOpen ? 0 : -35, scale: isOpen ? 1 : 0.7, opacity: isOpen ? 1 : 0.55 }}
                      transition={{ type: 'spring', stiffness: 260, damping: 16 }}
                    />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`div-${i}`}
                      className="div__body"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.55, ease }}
                    >
                      <div className="div__text">
                        {d.text.map((t, k) => (
                          <p key={k}>{t}</p>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
