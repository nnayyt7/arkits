import { useEffect } from 'react'
import { useMotionValue, useSpring } from 'framer-motion'

// Posisi kursor dinormalisasi -1..1 dari tengah layar, dengan pegas.
// Di perangkat sentuh nilainya tetap 0, jadi parallax hanya ikut scroll.
export function usePointer() {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 60, damping: 18 })
  const sy = useSpring(y, { stiffness: 60, damping: 18 })

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    const onMove = (e) => {
      x.set((e.clientX / window.innerWidth) * 2 - 1)
      y.set((e.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('pointermove', onMove)
    return () => window.removeEventListener('pointermove', onMove)
  }, [x, y])

  return { x: sx, y: sy }
}
