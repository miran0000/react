import { motion } from 'motion/react'

export function BrandLogo({ footer = false, onClick }) {
  return (
    <motion.a
      className={`brand${footer ? ' footer-brand' : ''}`}
      href="#home"
      onClick={onClick}
      aria-label="온담커피 홈"
      whileHover={{ scale: 1.035 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 400, damping: 24 }}
    >
      <span className="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 36 36" fill="none">
          <path d="M8 13h18v9a8 8 0 0 1-8 8h-2a8 8 0 0 1-8-8v-9Z" />
          <path d="M26 16h2a4 4 0 0 1 0 8h-3M12 5c0 2 2 2 2 4M19 4c0 2 2 2 2 4" />
          <path d="M6 32h24" />
        </svg>
      </span>
      <span className="brand-name">
        온담<span>COFFEE</span>
      </span>
    </motion.a>
  )
}
