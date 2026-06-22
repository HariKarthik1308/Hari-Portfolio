import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FiBriefcase, FiCalendar, FiCheckCircle } from 'react-icons/fi'
import SectionWrapper, { SectionHeader } from './SectionWrapper'

const responsibilities = [
  'Working on web development projects using React and Django',
  'Developing REST APIs and managing databases',
  'Building responsive websites for various client needs',
  'Designing modern interfaces using CSS and UI frameworks',
  'Improving user experience through intuitive design patterns',
  'Developing frontend components with HTML, CSS, and JavaScript',
]

const Experience = () => {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <SectionWrapper id="experience">
      <SectionHeader
        tag="Experience"
        title="Work Experience"
        subtitle="Practical experience that complements my academic learning."
      />

      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        className="max-w-4xl mx-auto"
      >
        <div className="glass-card p-6 sm:p-8 relative overflow-hidden group">
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500/5 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-accent-500/5 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shadow-xl shadow-primary-500/30 flex-shrink-0">
                  <FiBriefcase size={24} className="text-white" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-xl">Web Designer & Web Developer Intern</h3>
                  <p className="gradient-text font-semibold text-base mt-0.5">Internship Studio</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1.5 bg-green-500/10 border border-green-500/30 text-green-400 text-xs font-semibold rounded-full flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                  Currently Pursuing
                </span>
                <span className="px-3 py-1.5 glass border border-white/10 text-slate-400 text-xs rounded-full flex items-center gap-1.5">
                  <FiCalendar size={11} />
                  June 2026 – Present
                </span>
              </div>
            </div>

            {/* Divider */}
            <div className="w-full h-px bg-gradient-to-r from-primary-500/30 via-accent-500/30 to-transparent mb-6" />

            {/* Responsibilities */}
            <div>
              <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4 flex items-center gap-2">
                <span className="w-1 h-4 bg-gradient-to-b from-primary-500 to-accent-500 rounded-full" />
                Key Responsibilities
              </h4>
              <div className="grid sm:grid-cols-2 gap-3">
                {responsibilities.map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.1 * i, duration: 0.4 }}
                    className="flex items-start gap-3 p-3 rounded-lg bg-white/3 border border-white/5 hover:border-primary-500/20 transition-all"
                  >
                    <FiCheckCircle size={16} className="text-primary-400 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-400 text-sm">{item}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Tech stack */}
            <div className="mt-6">
              <h4 className="text-slate-500 text-xs uppercase tracking-wider mb-3">Technologies Used</h4>
              <div className="flex flex-wrap gap-2">
                {['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'React', 'Responsive Design', 'UI/UX'].map((tech) => (
                  <span key={tech} className="skill-tag">{tech}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </SectionWrapper>
  )
}

export default Experience
