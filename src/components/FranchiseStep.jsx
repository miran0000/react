import { motion } from 'motion/react'

export function FranchiseStep({ step }) {
  return (
    <motion.div
      className="step-card"
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.5, delay: (Number(step.number) - 1) * 0.12 }}
      whileHover={{ x: 8 }}
    >
      <span>{step.number}</span>
      <div>
        <strong>{step.title}</strong>
        <small>{step.description}</small>
      </div>
      <span className="step-arrow" aria-hidden="true">↗</span>
    </motion.div>
  )
}
