import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import logo from '../../assets/brand/logo.webp'
import { lockScroll } from '../../hooks/useLenis'
import './Loader.css'

const letters = 'ARKITS'.split('')

export default function Loader({ onDone }) {
  const [show, setShow] = useState(true)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    lockScroll(true)
    const t = setTimeout(() => setShow(false), reduce ? 200 : 2300)
    return () => clearTimeout(t)
  }, [])

  return (
    <AnimatePresence
      onExitComplete={() => {
        lockScroll(false)
        onDone?.()
      }}
    >
      {show && (
        <motion.div
          className="loader"
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          aria-hidden="true"
        >
          <motion.div
            className="loader__halo"
            initial={{ scale: 0.3, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.img
            src={logo}
            alt=""
            className="loader__logo"
            initial={{ scale: 0.6, opacity: 0, rotate: -25, filter: 'blur(12px)' }}
            animate={{ scale: 1, opacity: 1, rotate: 0, filter: 'blur(0px)' }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          />
          <div className="loader__word">
            {letters.map((l, i) => (
              <motion.span
                key={i}
                initial={{ y: '110%' }}
                animate={{ y: 0 }}
                transition={{ delay: 0.6 + i * 0.07, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                {l}
              </motion.span>
            ))}
          </div>
          <motion.p
            className="loader__sub"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
          >
            Arek Kutai Timur ITS
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
