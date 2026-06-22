import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const SectionWrapper = ({ children, id, className = '' }) => {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section id={id} className={`relative py-20 sm:py-24 ${className}`}>
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        {children}
      </motion.div>
    </section>
  )
}

export const SectionHeader = ({ title, subtitle, tag }) => (
  <div className="text-center mb-14">
    {tag && (
      <motion.span
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="inline-block px-3 py-1 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-400 text-xs font-semibold tracking-widest uppercase mb-4"
      >
        {tag}
      </motion.span>
    )}
    <h2 className="section-title mb-4">{title}</h2>
    {subtitle && <p className="text-slate-400 text-base max-w-2xl mx-auto">{subtitle}</p>}
  </div>
)

export default SectionWrapper
