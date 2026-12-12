import { motion } from 'motion/react'
import { BrandLogo } from '../components/BrandLogo.jsx'

export function SiteFooter() {
  return (
    <motion.footer
      className="site-footer"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6 }}
    >
      <div className="footer-main">
        <BrandLogo footer />
        <p>매일의 온도를 채우는 한 잔</p>
        <motion.a
          className="footer-top"
          href="#home"
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.96 }}
        >
          맨 위로 ↑
        </motion.a>
      </div>
      <div className="footer-bottom">
        <span>© 2026 ONDAM COFFEE. ALL RIGHTS RESERVED.</span>
        <span>좋은 커피, 좋은 하루.</span>
      </div>
    </motion.footer>
  )
}
