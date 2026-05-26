import { motion } from 'framer-motion'

// Lightweight reusable fade-up reveal that triggers once on scroll into view.
export default function SectionReveal({
  children,
  delay = 0,
  y = 28,
  className = '',
  amount = 0.25,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 1.1, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
