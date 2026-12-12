import { motion } from 'motion/react'
import { PromiseCard } from '../components/PromiseCard.jsx'
import { Eyebrow } from '../components/Eyebrow.jsx'
import { promiseItems } from '../data/homePage.js'
import { revealUp } from '../animations/reveal.js'

export function PromiseSection() {
  return (
    <section className="promise-section section-wrap" id="promise">
      <motion.div
        className="section-heading"
        variants={revealUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.6 }}
      >
        <Eyebrow>OUR PROMISE</Eyebrow>
        <h2>좋은 한 잔에는<br className="mobile-break" /> 좋은 마음이 담깁니다</h2>
      </motion.div>
      <div className="promise-grid">
        {promiseItems.map((item) => (
          <PromiseCard key={item.number} item={item} />
        ))}
      </div>
    </section>
  )
}
