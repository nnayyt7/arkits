import { useRef } from 'react'
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion'
import { marqueeWords } from '../../data/content'
import './Marquee.css'

const wrap = (min, max, v) => {
  const r = max - min
  return ((((v - min) % r) + r) % r) + min
}

// Teks berjalan yang ikut mempercepat & berbalik arah sesuai scroll.
function Row({ base = 3, words, className }) {
  const x = useMotionValue(0)
  const { scrollY } = useScroll()
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 })
  const factor = useTransform(velocity, [-1500, 0, 1500], [-4, 0, 4], { clamp: false })
  const dir = useRef(1)
  const translate = useTransform(x, (v) => `${wrap(-50, 0, v)}%`)

  useAnimationFrame((_, delta) => {
    let move = dir.current * base * (delta / 1000)
    const f = factor.get()
    if (f < 0) dir.current = -1
    else if (f > 0) dir.current = 1
    move += dir.current * move * Math.abs(f)
    x.set(x.get() - move)
  })

  const items = [...words, ...words]
  return (
    <div className={`marquee__row ${className}`}>
      <motion.div className="marquee__track" style={{ x: translate }}>
        {[0, 1].map((k) => (
          <div className="marquee__set" key={k} aria-hidden={k === 1}>
            {items.map((w, i) => (
              <span key={i} className="marquee__item">
                {w}
                <Star />
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  )
}

function Star() {
  return (
    <svg className="marquee__star" viewBox="0 0 40 40" aria-hidden="true">
      <path d="M20 0c2 11 9 18 20 20-11 2-18 9-20 20C18 29 11 22 0 20 11 18 18 11 20 0Z" />
    </svg>
  )
}

export default function Marquee() {
  return (
    <section className="marquee" aria-label="INI LHO ITS! 2027 x ARKITS">
      <Row base={2.2} words={marqueeWords} className="marquee__row--a" />
      <Row base={-1.8} words={[...marqueeWords].reverse()} className="marquee__row--b" />
    </section>
  )
}
