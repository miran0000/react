import { motion } from 'motion/react'

export function MenuCard({ item, number }) {
  return (
    <motion.article
      className="menu-card"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: (number - 1) * 0.1 }}
      whileHover={{ y: -7 }}
      whileTap={{ scale: 0.985 }}
    >
      <div className="menu-image-wrap">
        <img
          className="menu-image"
          src={item.image}
          alt={item.alt}
          loading="lazy"
        />
        <span className="menu-label">{item.label}</span>
        <span className="menu-index">0{number}</span>
      </div>
      <div className="menu-card-copy">
        <div>
          <h3>{item.name}</h3>
          <p>{item.description}</p>
        </div>
        <span className="menu-price">{item.price}</span>
      </div>
    </motion.article>
  )
}
