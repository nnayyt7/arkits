import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import rays from '../../assets/photos/forest-rays.webp'
import ornament from '../../assets/decor/ornament.webp'
import { about } from '../../data/content'
import { RevealText } from '../common/Reveal'
import './GetToKnow.css'

export default function GetToKnow() {
  const ref = useRef(null)
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const photoY = useTransform(p, [0, 1], ['-12%', '12%'])
  const ornR = useTransform(p, [0, 1], [-30, 60])
  const colA = useTransform(p, [0, 1], [60, -60])
  const colB = useTransform(p, [0, 1], [140, -140])

  return (
    <section id="kenalan" ref={ref} className="gtk">
      <motion.img
        src={ornament}
        alt=""
        className="gtk__ornament"
        style={{ rotate: ornR }}
        aria-hidden="true"
      />
      <div className="wrap gtk__grid">
        <div className="gtk__head">
          <RevealText lines={['Get', 'to know']} className="gtk__title" />
          <div className="gtk__photo">
            <motion.img src={rays} alt="Berkas cahaya di antara pepohonan hutan" style={{ y: photoY }} />
          </div>
        </div>

        <motion.article className="gtk__block" style={{ y: colA }}>
          <h3>INI LHO ITS!</h3>
          <p>{about.ilits}</p>
        </motion.article>

        <motion.article className="gtk__block gtk__block--dark" style={{ y: colB }}>
          <h3>
            INI LHO ITS! 2027
            <span>× ARKITS</span>
          </h3>
          <p>{about.collab}</p>
        </motion.article>
      </div>
    </section>
  )
}
