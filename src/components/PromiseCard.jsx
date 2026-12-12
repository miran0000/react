import { motion } from 'motion/react'

export function PromiseCard({ item }) {
  return (
    <motion.article
      className="promise-card"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55, delay: (Number(item.number) - 1) * 0.12 }}
      whileHover={{ y: -5 }}
    >
      <span className="promise-number">{item.number}</span>
      <div className="promise-icon" aria-hidden="true">{item.icon}</div>
      <h3>{item.title}</h3>
      <p>
        {item.descriptionLines[0]}
        <br />
        {item.descriptionLines[1]}
      </p>
    </motion.article>
  )
}
