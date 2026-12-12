import { useState } from 'react'
import { motion } from 'motion/react'
import { BrandLogo } from '../components/BrandLogo.jsx'

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => {
    setMenuOpen(false)
  }

  const toggleMenu = () => {
    setMenuOpen((isOpen) => !isOpen)
  }

  return (
    <motion.header
      className="site-header"
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <BrandLogo onClick={closeMenu} />

      <motion.button
        className={`menu-toggle${menuOpen ? ' is-open' : ''}`}
        type="button"
        aria-label={menuOpen ? '메뉴 닫기' : '메뉴 열기'}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={toggleMenu}
        whileTap={{ scale: 0.9 }}
      >
        <span />
        <span />
      </motion.button>

      <nav
        className={`primary-navigation${menuOpen ? ' is-open' : ''}`}
        id="primary-navigation"
        aria-label="주요 메뉴"
      >
        <motion.a href="#story" onClick={closeMenu} whileHover={{ y: -2 }}>브랜드 이야기</motion.a>
        <motion.a href="#menu" onClick={closeMenu} whileHover={{ y: -2 }}>메뉴</motion.a>
        <motion.a href="#franchise" onClick={closeMenu} whileHover={{ y: -2 }}>가맹 안내</motion.a>
        <motion.a
          className="nav-cta"
          href="#franchise"
          onClick={closeMenu}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.97 }}
        >
          함께 시작하기 <span aria-hidden="true">↗</span>
        </motion.a>
      </nav>
    </motion.header>
  )
}
