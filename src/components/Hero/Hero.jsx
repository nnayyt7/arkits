import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import forest from '../../assets/photos/forest-river.jpg'
import logo from '../../assets/brand/logo.webp'
import orchid from '../../assets/decor/orchid-black.webp'
import leafStar from '../../assets/decor/leaf-star.webp'
import { about } from '../../data/content'
import { usePointer } from '../../hooks/usePointer'
import { scrollToId } from '../../hooks/useLenis'
import './Hero.css'

const ease = [0.22, 1, 0.36, 1]

export default function Hero({ ready }) {
  const ref = useRef(null)
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const pointer = usePointer()

  // lapisan scroll: makin jauh makin lambat
  const photoY = useTransform(p, [0, 1], ['0%', '35%'])
  const photoScale = useTransform(p, [0, 1], [1.08, 1.25])
  const titleY = useTransform(p, [0, 1], ['0%', '-60%'])
  const logoY = useTransform(p, [0, 1], ['0%', '-30%'])
  const cardY = useTransform(p, [0, 1], ['0%', '-90%'])
  const leafRotate = useTransform(p, [0, 1], [0, -14])
  const ringsY = useTransform(p, [0, 1], ['0%', '120%'])

  // lapisan kursor
  const logoX = useTransform(pointer.x, (v) => v * -18)
  const logoTilt = useTransform(pointer.x, (v) => v * 4)
  const orchidX = useTransform(pointer.x, (v) => v * 30)
  const orchidY = useTransform(pointer.y, (v) => v * 22)
  const photoX = useTransform(pointer.x, (v) => v * 12)

  const show = ready ? 'show' : 'hide'

  return (
    <section id="top" ref={ref} className="hero">
      <motion.div className="hero__photo" style={{ y: photoY, x: photoX, scale: photoScale }}>
        <img src={forest} alt="Sungai membelah hutan hijau dilihat dari udara" fetchpriority="high" />
      </motion.div>
      <div className="hero__ground" aria-hidden="true" />

      <motion.div className="hero__rings" style={{ y: ringsY }} aria-hidden="true">
        <span />
        <span />
        <span />
      </motion.div>

      <div className="hero__grid wrap">
        <motion.div className="hero__title" style={{ y: titleY }}>
          <motion.img
            src={orchid}
            alt=""
            className="hero__orchid"
            style={{ x: orchidX, y: orchidY }}
            initial={{ opacity: 0, rotate: -40, scale: 0.6 }}
            animate={ready ? { opacity: 1, rotate: 0, scale: 1 } : {}}
            transition={{ duration: 1.2, ease, delay: 0.3 }}
          />
          <h1>
            <Line variant={show} delay={0.05} className="hero__meet">
              Meet
            </Line>
            <Line variant={show} delay={0.18} className="hero__arkits">
              ARKITS
            </Line>
          </h1>
        </motion.div>

        <motion.div className="hero__logo" style={{ y: logoY }}>
          <motion.div className="hero__halo" style={{ x: logoX }} aria-hidden="true" />
          <motion.img
            src={logo}
            alt="Logo ARKITS: burung enggang bertengger di gerigi dengan anggrek hitam"
            style={{ x: logoX, rotate: logoTilt }}
            initial={{ opacity: 0, scale: 0.7 }}
            animate={ready ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1.2, ease, delay: 0.1 }}
            whileTap={{ scale: 0.94, rotate: -8 }}
          />
          <motion.div
            className="hero__intro"
            initial={{ opacity: 0, y: 24 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, ease, delay: 0.5 }}
          >
            <p className="hero__name">ARKITS</p>
            <p>{about.arkits}</p>
          </motion.div>
        </motion.div>

        <motion.button
          className="hero__card"
          style={{ y: cardY }}
          onClick={() => scrollToId('logo')}
          initial={{ opacity: 0, y: 60 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease, delay: 0.35 }}
        >
          <span>What’s in the logo?</span>
          <small>Lihat maknanya</small>
        </motion.button>
      </div>

      <motion.img
        src={leafStar}
        alt=""
        className="hero__leaf"
        style={{ rotate: leafRotate }}
        aria-hidden="true"
      />

      <motion.div
        className="hero__scroll"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ delay: 1.2 }}
        aria-hidden="true"
      >
        <span />
        Gulir
      </motion.div>
    </section>
  )
}

function Line({ children, variant, delay, className }) {
  return (
    <span className={`hero__line ${className}`}>
      <motion.span
        initial="hide"
        animate={variant}
        variants={{ hide: { y: '110%' }, show: { y: 0 } }}
        transition={{ duration: 1.1, ease, delay }}
      >
        {children}
      </motion.span>
    </span>
  )
}
