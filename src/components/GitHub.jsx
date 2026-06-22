import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FiGithub, FiStar, FiGitCommit, FiGitBranch, FiExternalLink, FiCode } from 'react-icons/fi'
import SectionWrapper, { SectionHeader } from './SectionWrapper'

const repos = [
  {
    name: 'transport-management-system',
    description: 'A transportation management platform to manage routes, vehicles, and schedules.',
    language: 'Python',
    stars: 1,
    forks: 0,
    color: '#3b82f6',
  },
  {
    name: 'campus-resources-mgmt',
    description: 'Web application for managing campus facilities and resources efficiently.',
    language: 'JavaScript',
    stars: 1,
    forks: 0,
    color: '#f59e0b',
  },
  {
    name: 'ai-handwriting-generator',
    description: 'AI-powered tool that converts digital content to realistic handwriting.',
    language: 'Python',
    stars: 2,
    forks: 0,
    color: '#10b981',
  },
]

const stats = [
  { icon: FiGitCommit, label: 'Contributions', value: '50+' },
  { icon: FiCode, label: 'Repositories', value: '10+' },
  { icon: FiStar, label: 'Stars Earned', value: '5+' },
  { icon: FiGitBranch, label: 'Branches', value: '15+' },
]

const langColors = {
  Python: '#3572A5',
  JavaScript: '#f1e05a',
  Java: '#b07219',
  HTML: '#e34c26',
  CSS: '#563d7c',
}

const GitHub = () => {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <SectionWrapper id="github" className="bg-dark-800/30">
      <SectionHeader
        tag="GitHub"
        title="Open Source & Coding"
        subtitle="Explore my repositories and contributions on GitHub."
      />

      {/* Profile card */}
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        className="glass-card p-6 sm:p-8 mb-8 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-72 h-72 bg-primary-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 relative z-10">
          {/* Avatar */}
          <div className="relative flex-shrink-0">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shadow-xl">
              <FiGithub size={36} className="text-white" />
            </div>
            <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-dark-900 rounded-full flex items-center justify-center border border-green-500/30">
              <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
            </div>
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0">
            <h3 className="text-white font-bold text-xl">HariKarthik1308</h3>
            <p className="text-slate-400 text-sm mt-0.5">Computer Science & Engineering Student</p>
            <p className="text-slate-500 text-xs mt-1 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-primary-400" />
              github.com/HariKarthik1308
            </p>
          </div>

          <a
            href="https://github.com/HariKarthik1308"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary flex items-center gap-2 py-2.5 px-5 text-sm"
          >
            <span className="flex items-center gap-2">
              <FiGithub size={15} />
              View Profile
            </span>
          </a>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 pt-6 border-t border-white/5 relative z-10">
          {stats.map(({ icon: Icon, label, value }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 * i }}
              className="text-center"
            >
              <div className="w-10 h-10 rounded-xl bg-primary-500/10 border border-primary-500/20 flex items-center justify-center text-primary-400 mx-auto mb-2">
                <Icon size={18} />
              </div>
              <p className="text-white font-bold text-lg">{value}</p>
              <p className="text-slate-500 text-xs">{label}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Contribution graph placeholder */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="glass-card p-6 mb-8"
      >
        <h4 className="text-white font-semibold mb-4 flex items-center gap-2">
          <FiGitCommit size={16} className="text-primary-400" />
          Contribution Activity
        </h4>
        <div className="grid gap-1" style={{ gridTemplateColumns: 'repeat(52, 1fr)' }}>
          {Array.from({ length: 364 }, (_, i) => {
            const rand = Math.random()
            let bg = 'bg-white/5'
            if (rand > 0.85) bg = 'bg-primary-500'
            else if (rand > 0.7) bg = 'bg-primary-600/70'
            else if (rand > 0.55) bg = 'bg-primary-700/50'
            else if (rand > 0.45) bg = 'bg-primary-800/30'
            return (
              <div
                key={i}
                className={`aspect-square rounded-sm ${bg} hover:opacity-100 transition-opacity`}
                style={{ minWidth: 0 }}
              />
            )
          })}
        </div>
        <div className="flex items-center justify-end gap-2 mt-3 text-xs text-slate-600">
          <span>Less</span>
          {['bg-white/5', 'bg-primary-800/30', 'bg-primary-700/50', 'bg-primary-600/70', 'bg-primary-500'].map((c, i) => (
            <div key={i} className={`w-3 h-3 rounded-sm ${c}`} />
          ))}
          <span>More</span>
        </div>
      </motion.div>

      {/* Featured repos */}
      <div>
        <h4 className="text-white font-semibold mb-4 flex items-center gap-2">
          <FiStar size={16} className="text-primary-400" />
          Featured Repositories
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {repos.map((repo, i) => (
            <motion.a
              key={repo.name}
              href="https://github.com/HariKarthik1308"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-5 flex flex-col gap-3 hover:border-primary-500/30 group"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <FiCode size={15} className="text-primary-400 flex-shrink-0" />
                  <span className="text-white font-semibold text-sm group-hover:text-primary-400 transition-colors truncate">{repo.name}</span>
                </div>
                <FiExternalLink size={13} className="text-slate-600 group-hover:text-primary-400 transition-colors flex-shrink-0" />
              </div>

              <p className="text-slate-500 text-xs leading-relaxed">{repo.description}</p>

              <div className="flex items-center gap-4 text-xs text-slate-500 mt-auto">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: langColors[repo.language] || '#888' }} />
                  {repo.language}
                </span>
                <span className="flex items-center gap-1">
                  <FiStar size={11} />
                  {repo.stars}
                </span>
                <span className="flex items-center gap-1">
                  <FiGitBranch size={11} />
                  {repo.forks}
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}

export default GitHub
