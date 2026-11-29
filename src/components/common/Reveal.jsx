import { motion } from 'framer-motion'

// Teks muncul per baris saat masuk layar (masking dari bawah).
export function RevealText({ as: Tag = 'h2', lines, className, delay = 0 }) {
  return (
    <Tag className={className}>
      {lines.map((line, i) => (
        <span key={i} style={{ display: 'block', overflow: 'hidden', paddingBottom: '0.06em' }}>
          <motion.span
            style={{ display: 'block' }}
            initial={{ y: '105%' }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.9, delay: delay + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}
