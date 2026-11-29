import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import jungle from '../../assets/photos/jungle-art.webp'
import { nameParts } from '../../data/content'
import './NameMeaning.css'

// "Arek Kutim ITS" menyusut menjadi "ARKITS" mengikuti scroll.
export default function NameMeaning() {
  const ref = useRef(null)
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] })

  const squeeze = useTransform(p, [0.15, 0.55], [1, 0])
  const restWidth = useTransform(squeeze, (v) => `${v * 4.2}em`)
  const gap = useTransform(squeeze, (v) => `${0.06 + v * 0.22}em`)
  const bgY = useTransform(p, [0, 1], ['-8%', '8%'])
  const bgScale = useTransform(p, [0, 1], [1.15, 1])
  const done = useTransform(p, [0.5, 0.6], [0, 1])

  return (
    <section id="arek-kutim" ref={ref} className="name">
      <div className="name__sticky">
        <motion.img
          src={jungle}
          alt=""
          className="name__bg"
          style={{ y: bgY, scale: bgScale }}
          aria-hidden="true"
        />
        <div className="name__veil" aria-hidden="true" />

        <div className="name__inner wrap">
          <p className="name__lead">Dari mana nama kami?</p>

          <h2 className="name__word" aria-label="ARKITS, singkatan dari Arek Kutim ITS">
            {nameParts.map((part) => (
              <motion.span key={part.word} className="name__part" style={{ marginRight: gap }} aria-hidden="true">
                <span className="name__take">{part.take}</span>
                <motion.span className="name__rest" style={{ maxWidth: restWidth, opacity: squeeze }}>
                  {part.word.slice(part.take.length)}
                </motion.span>
              </motion.span>
            ))}
          </h2>

          <div className="name__parts">
            {nameParts.map((part, i) => (
              <motion.article
                key={part.word}
                className="name__card"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-15% 0px' }}
                transition={{ duration: 0.8, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              >
                <h3>
                  <span>{part.take}</span>
                  {part.word.slice(part.take.length)}
                </h3>
                <p>{part.meaning}</p>
              </motion.article>
            ))}
          </div>

          <motion.p className="name__closing" style={{ opacity: done }}>
            Arek Kutim ITS: mahasiswa ITS asal Kutai Timur yang membawa kontribusinya pulang ke daerah asal.
          </motion.p>
        </div>
      </div>
    </section>
  )
}
