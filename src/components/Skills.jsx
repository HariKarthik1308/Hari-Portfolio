import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import SectionWrapper, { SectionHeader } from './SectionWrapper'

const skillCategories = [
  {
    category: 'Languages',
    icon: '💬',
    color: 'from-violet-500 to-primary-500',
    borderColor: 'border-violet-500/20',
    bgColor: 'bg-violet-500/5',
    skills: [
      { name: 'Java', level: 60 },
      { name: 'Python', level: 75 },
      { name: 'JavaScript', level: 85 },
    ],
  },
  {
    category: 'Frontend',
    icon: '🎨',
    color: 'from-primary-500 to-blue-500',
    borderColor: 'border-primary-500/20',
    bgColor: 'bg-primary-500/5',
    skills: [
      { name: 'HTML', level: 95 },
      { name: 'CSS', level: 90 },
      { name: 'Bootstrap', level: 85 },
      { name: 'React', level: 78 },
    ],
  },
  {
    category: 'Backend',
    icon: '⚙️',
    color: 'from-green-500 to-accent-500',
    borderColor: 'border-green-500/20',
    bgColor: 'bg-green-500/5',
    skills: [
      { name: 'Django', level: 70 },
      { name: 'REST APIs', level: 72 },
    ],
  },
  {
    category: 'Database',
    icon: '🗄️',
    color: 'from-orange-500 to-yellow-500',
    borderColor: 'border-orange-500/20',
    bgColor: 'bg-orange-500/5',
    skills: [
      { name: 'MySQL', level: 75 },
    ],
  },
  {
    category: 'Tools',
    icon: '🔧',
    color: 'from-accent-500 to-cyan-600',
    borderColor: 'border-accent-500/20',
    bgColor: 'bg-accent-500/5',
    skills: [
      { name: 'Git', level: 80 },
      { name: 'GitHub', level: 82 },
      { name: 'VS Code', level: 90 },
      { name: 'Postman', level: 70 },
    ],
  },
  {
    category: 'Soft Skills',
    icon: '🌟',
    color: 'from-pink-500 to-rose-500',
    borderColor: 'border-pink-500/20',
    bgColor: 'bg-pink-500/5',
    skills: [
      { name: 'Communication', level: 90 },
      { name: 'Teamwork', level: 88 },
      { name: 'Problem Solving', level: 85 },
      { name: 'Adaptability', level: 90 },
      { name: 'Time Management', level: 82 },
    ],
  },
]

const SkillBar = ({ name, level, color, inView, delay }) => (
  <div className="mb-3">
    <div className="flex justify-between items-center mb-1">
      <span className="text-slate-300 text-sm font-medium">{name}</span>
      <span className="text-slate-500 text-xs">{level}%</span>
    </div>
    <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        animate={inView ? { width: `${level}%` } : { width: 0 }}
        transition={{ duration: 0.8, delay, ease: 'easeOut' }}
        className={`h-full rounded-full bg-gradient-to-r ${color}`}
      />
    </div>
  </div>
)

const SkillCard = ({ category, icon, color, borderColor, bgColor, skills, index }) => {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`glass-card p-6 ${bgColor} border ${borderColor} relative overflow-hidden group`}
    >
      {/* Glow on hover */}
      <div className={`absolute inset-0 bg-gradient-to-br ${color} opacity-0 group-hover:opacity-5 transition-opacity duration-300 rounded-xl`} />

      {/* Header */}
      <div className="flex items-center gap-3 mb-5 relative z-10">
        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center text-lg shadow-lg`}>
          {icon}
        </div>
        <h3 className="text-white font-bold text-base">{category}</h3>
        <span className="ml-auto text-slate-600 text-xs">{skills.length} skills</span>
      </div>

      {/* Skills */}
      <div className="relative z-10">
        {skills.map((skill, i) => (
          <SkillBar
            key={skill.name}
            name={skill.name}
            level={skill.level}
            color={color}
            inView={inView}
            delay={0.1 + i * 0.1}
          />
        ))}
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5 mt-4 relative z-10 pt-4 border-t border-white/5">
        {skills.map((skill) => (
          <span
            key={skill.name}
            className="skill-tag text-xs"
          >
            {skill.name}
          </span>
        ))}
      </div>
    </motion.div>
  )
}

const Skills = () => {
  return (
    <SectionWrapper id="skills" className="bg-dark-800/30">
      <SectionHeader
        tag="Skills"
        title="Technical Expertise"
        subtitle="A comprehensive overview of my technical skills and competencies."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {skillCategories.map((cat, i) => (
          <SkillCard key={cat.category} {...cat} index={i} />
        ))}
      </div>
    </SectionWrapper>
  )
}

export default Skills
