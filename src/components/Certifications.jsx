import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FiAward } from 'react-icons/fi'
import SectionWrapper, { SectionHeader } from './SectionWrapper'

const certifications = [
  {
    title: 'Ignite Bootcamp',
    subtitle: 'Venture Idea Development',
    icon: '🚀',
    color: 'from-orange-500 to-yellow-500',
    bg: 'bg-orange-500/5',
    border: 'border-orange-500/20',
  },
  {
    title: 'Industrial Safety & Risk Assessment',
    subtitle: 'Safety Certification',
    icon: '🛡️',
    color: 'from-red-500 to-orange-500',
    bg: 'bg-red-500/5',
    border: 'border-red-500/20',
  },
  {
    title: 'Nurture InfoTech',
    subtitle: 'Full Stack Development',
    icon: '💻',
    color: 'from-primary-500 to-accent-500',
    bg: 'bg-primary-500/5',
    border: 'border-primary-500/20',
  },
]

const Certifications = () => {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <SectionWrapper id="certifications">
      <SectionHeader
        tag="Certifications"
        title="Licenses & Certifications"
        subtitle="Professional certifications and training programs that strengthen my skill set."
      />

      <div
        ref={ref}
        className="grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-4xl mx-auto"
      >
        {certifications.map((cert, i) => (
          <motion.div
            key={cert.title}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: i * 0.12 }}
            className={`glass-card p-6 flex flex-col items-center text-center gap-4 ${cert.bg} border ${cert.border} group`}
          >
            <div
              className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${cert.color} flex items-center justify-center text-3xl shadow-xl group-hover:scale-110 transition-transform duration-300`}
            >
              {cert.icon}
            </div>
            <div>
              <h3 className="text-white font-bold text-base mb-1">{cert.title}</h3>
              <p className="text-slate-400 text-sm">{cert.subtitle}</p>
            </div>
            <div className="mt-auto">
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-500/10 border border-primary-500/20">
                <FiAward size={12} className="text-primary-400" />
                <span className="text-primary-400 text-xs font-medium">Certified</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  )
}

export default Certifications
