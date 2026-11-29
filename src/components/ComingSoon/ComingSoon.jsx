import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import karst from '../../assets/photos/karst.webp'
import hornbill from '../../assets/photos/hornbill-branch.webp'
import leafStar from '../../assets/decor/leaf-star.webp'
import { timeline } from '../../data/content'
import './ComingSoon.css'

const visit = timeline[timeline.length - 1]

// Foto karst membesar dari bingkai ke layar penuh, enggang masuk dari kiri.
export default function ComingSoon() {
  const ref = useRef(null)
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] })

  const clip = useTransform(p, [0, 0.45], ['inset(22% 6% 22% 6% round 28px)', 'inset(0% 0% 0% 0% round 0px)'])
  const imgScale = useTransform(p, [0, 1], [1.25, 1])
  const textScale = useTransform(p, [0, 0.45], [0.82, 1.08])
  const textY = useTransform(p, [0.45, 1], ['0%', '-40%'])
  const birdX = useTransform(p, [0.05, 0.4], ['-70%', '0%'])
  const birdY = useTransform(p, [0, 1], ['10%', '-6%'])
  const leafY = useTransform(p, [0, 1], ['-30%', '30%'])
  const leafR = useTransform(p, [0, 1], [-20, 25])
  const noteOpacity = useTransform(p, [0.55, 0.7], [0, 1])
  const noteY = useTransform(p, [0.55, 0.7], [40, 0])

  return (
    <section ref={ref} className="soon" aria-label="Coming soon">
      <div className="soon__sticky">
        <div className="soon__blob" aria-hidden="true" />
        <motion.div className="soon__photo" style={{ clipPath: clip }}>
          <motion.img src={karst} alt="Hutan karst dari udara" style={{ scale: imgScale }} />
          <div className="soon__shade" />
        </motion.div>

        <motion.h2 className="soon__title" style={{ scale: textScale, y: textY }}>
          Coming soon
        </motion.h2>

        <motion.img
          src={leafStar}
          alt=""
          className="soon__leaf"
          style={{ y: leafY, rotate: leafR }}
          aria-hidden="true"
        />
        <motion.img
          src={hornbill}
          alt="Burung enggang bertengger di dahan"
          className="soon__bird"
          style={{ x: birdX, y: birdY }}
        />

        <motion.div className="soon__note" style={{ opacity: noteOpacity, y: noteY }}>
          <p className="soon__note-name">{visit.name}</p>
          <p>
            Kami pulang ke sekolah-sekolah di Kutai Timur untuk memperkenalkan ITS. <strong>{visit.date}</strong>
          </p>
        </motion.div>
      </div>
    </section>
  )
}
