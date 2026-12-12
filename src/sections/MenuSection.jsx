import { motion } from 'motion/react'
import { MenuCard } from '../components/MenuCard.jsx'
import { Eyebrow } from '../components/Eyebrow.jsx'
import { menuItems } from '../data/homePage.js'
import { revealUp } from '../animations/reveal.js'

export function MenuSection() {
  return (
    <section className="menu-section" id="menu">
      <div className="section-wrap">
        <div className="menu-heading">
          <motion.div
            className="section-heading"
            variants={revealUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
          >
            <Eyebrow>A LITTLE TASTE OF ONDAM</Eyebrow>
            <h2>온담의 작은 즐거움</h2>
            <p className="section-description">매일 마시고 싶은 커피부터 기분 좋은 디저트까지.</p>
          </motion.div>
          <motion.a
            className="text-link menu-more"
            href="#franchise"
            whileHover={{ x: 5 }}
            whileTap={{ scale: 0.97 }}
          >
            가맹 안내 보기 <span aria-hidden="true">↗</span>
          </motion.a>
        </div>
        <div className="menu-grid">
          {menuItems.map((item, index) => (
            <MenuCard key={item.name} item={item} number={index + 1} />
          ))}
        </div>
      </div>
    </section>
  )
}
