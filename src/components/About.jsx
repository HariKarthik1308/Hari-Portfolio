import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FiUser, FiCode, FiTarget, FiAward } from 'react-icons/fi'
import SectionWrapper, { SectionHeader } from './SectionWrapper'

const stats = [
  { icon: FiCode, label: 'Projects Built', value: '3+' },
  { icon: FiAward, label: 'Internship', value: '1' },
  { icon: FiTarget, label: 'Technologies', value: '10+' },
  { icon: FiUser, label: 'Open to Work', value: 'Yes' },
]

const About = () => {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <SectionWrapper id="about">
      <SectionHeader
        tag="About Me"
        title="Who I Am"
        subtitle="A passionate developer committed to crafting excellent digital experiences."
      />

      <div className="grid lg:grid-cols-2 gap-12 items-center">
        {/* Left — visual */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, x: -40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="relative glass-card p-8 overflow-hidden">
            {/* Decorative orbs */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-primary-500/10 rounded-full blur-2xl" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-accent-500/10 rounded-full blur-2xl" />

            {/* Avatar */}
            <div className="relative flex items-center gap-5 mb-6">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shadow-xl shadow-primary-500/30 flex-shrink-0">
                <span className="text-white font-black text-3xl">H</span>
              </div>
              <div>
                <h3 className="text-white font-bold text-xl">Hari N</h3>
                <p className="text-primary-400 text-sm font-medium">B.E. — Computer Science &amp; Engineering</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-green-400 text-xs">Available for work</span>
                </div>
              </div>
            </div>

            {/* Info rows */}
            <div className="space-y-3 relative z-10">
              {[
                { label: 'Degree', value: 'B.E. - Computer Science & Engineering' },
                { label: 'Email', value: 'harikarthik437@gmail.com' },
                { label: 'Focus', value: 'Software & Web Development' },
                { label: 'Status', value: 'Internship (Currently Pursuing)' },
              ].map(({ label, value }) => (
                <div key={label} className="flex items-start gap-3 py-2 border-b border-white/5 last:border-0">
                  <span className="text-slate-500 text-sm w-20 flex-shrink-0">{label}</span>
                  <span className="text-slate-300 text-sm font-medium">{value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 gap-3 mt-4">
            {stats.map(({ icon: Icon, label, value }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.1 * i, duration: 0.5 }}
                className="glass-card p-4 flex items-center gap-3"
              >
                <div className="w-9 h-9 rounded-lg bg-primary-500/10 border border-primary-500/20 flex items-center justify-center text-primary-400">
                  <Icon size={16} />
                </div>
                <div>
                  <p className="text-white font-bold text-lg leading-none">{value}</p>
                  <p className="text-slate-500 text-xs mt-0.5">{label}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right — text */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="space-y-6"
        >
          <div>
            <h3 className="text-2xl font-bold text-white mb-3">
              Career <span className="gradient-text">Objective</span>
            </h3>
            <p className="text-slate-400 leading-relaxed text-base">
              A motivated and enthusiastic fresher looking for opportunities to contribute to
              innovative software projects while continuously improving technical and professional skills.
            </p>
          </div>

          <div className="glass-card p-6 space-y-4">
            <h4 className="text-white font-semibold flex items-center gap-2">
              <span className="w-1 h-5 bg-gradient-to-b from-primary-500 to-accent-500 rounded-full" />
              What I bring to the table
            </h4>
            {[
              'Strong foundation in Computer Science fundamentals',
              'Hands-on experience with modern web technologies',
              'Passion for building user-friendly applications',
              'Quick learner with adaptability to new technologies',
              'Team player with excellent communication skills',
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="flex items-start gap-3 text-sm text-slate-400"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 mt-1.5 flex-shrink-0" />
                {item}
              </motion.div>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            {['React', 'Python', 'Java', 'Django', 'MySQL', 'Git', 'Bootstrap'].map((tech) => (
              <span key={tech} className="skill-tag">{tech}</span>
            ))}
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  )
}

export default About
