import { motion } from 'framer-motion'
import ridge from '../../assets/decor/ridge.webp'
import badge from '../../assets/brand/badge-oval.webp'
import ornament from '../../assets/decor/ornament.webp'
import { site } from '../../data/content'
import { scrollToId } from '../../hooks/useLenis'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="foot">
      <div className="foot__ridge" style={{ '--ridge': `url(${ridge})` }} aria-hidden="true" />
      <img src={ornament} alt="" className="foot__orn" aria-hidden="true" />
      <div className="wrap foot__inner">
        <motion.img
          src={badge}
          alt="ARKITS"
          className="foot__badge"
          whileHover={{ rotate: -4, scale: 1.04 }}
          transition={{ type: 'spring', stiffness: 200, damping: 12 }}
        />
        <div className="foot__cols">
          <div>
            <p className="foot__label">Ikuti kami</p>
            <a href={site.instagramUrl} target="_blank" rel="noreferrer" className="foot__ig">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.3" cy="6.7" r="1" />
              </svg>
              @{site.instagram}
            </a>
          </div>
          <div>
            <p className="foot__label">Acara</p>
            <p>{site.event} × ARKITS</p>
          </div>
          <button className="foot__top" onClick={() => scrollToId('top')}>
            Kembali ke atas
          </button>
        </div>
      </div>
      <p className="foot__big" aria-hidden="true">
        Arek Kutim
      </p>
      <p className="foot__copy wrap">© 2026 ARKITS, Forda Kutai Timur ITS</p>
    </footer>
  )
}
