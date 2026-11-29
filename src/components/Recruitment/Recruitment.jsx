import { useMemo, useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import hornbill from '../../assets/brand/hornbill.webp'
import { links, rules, timeline } from '../../data/content'
import { RevealText } from '../common/Reveal'
import './Recruitment.css'

const labels = { done: 'Selesai', now: 'Berlangsung', next: 'Segera' }

function stageStatus(start, end, today) {
  const s = new Date(`${start}T00:00:00`)
  const e = new Date(`${end}T23:59:59`)
  if (today > e) return 'done'
  if (today >= s) return 'now'
  return 'next'
}

export default function Recruitment() {
  const lineRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: lineRef, offset: ['start 75%', 'end 60%'] })
  const draw = useSpring(scrollYProgress, { stiffness: 90, damping: 22 })

  const stages = useMemo(() => {
    const today = new Date()
    return timeline.map((t) => ({ ...t, status: stageStatus(t.start, t.end, today) }))
  }, [])
  const current = stages.findIndex((s) => s.status !== 'done')

  return (
    <section id="rekrutmen" className="rec">
      <div className="wrap">
        <div className="rec__head">
          <RevealText lines={['Open', 'recruitment']} className="rec__title" />
          <p className="rec__sub">Staff INI LHO ITS! 2027 × ARKITS</p>
        </div>

        <div className="rec__grid">
          <div className="rec__rules">
            <h3>Peraturan umum</h3>
            <ol>
              {rules.map((r, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-10% 0px' }}
                  transition={{ duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span className="rec__num">{i + 1}</span>
                  <p>{r}</p>
                </motion.li>
              ))}
            </ol>

            <div className="rec__links">
              {links.map((l) => (
                <a
                  key={l.url}
                  href={l.url}
                  target="_blank"
                  rel="noreferrer"
                  className={`rec__link ${l.highlight ? 'rec__link--hi' : ''}`}
                >
                  <span>{l.label}</span>
                  <small>{l.url.replace('https://', '')}</small>
                </a>
              ))}
            </div>
          </div>

          <div className="rec__timeline">
            <h3>Timeline</h3>
            <ol ref={lineRef} className="tl">
              <span className="tl__rail" aria-hidden="true">
                <motion.span style={{ scaleY: draw }} />
              </span>
              {stages.map((s, i) => (
                <motion.li
                  key={s.name}
                  className={`tl__item tl__item--${s.status}`}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-12% 0px' }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span className="tl__dot" aria-hidden="true">
                    {i === current && (
                      <motion.img
                        src={hornbill}
                        alt=""
                        className="tl__bird"
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                      />
                    )}
                  </span>
                  <div className="tl__body">
                    <span className="tl__status">{labels[s.status]}</span>
                    <p className="tl__name">{s.name}</p>
                    <p className="tl__date">{s.date}</p>
                  </div>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
