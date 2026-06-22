import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FiCalendar, FiMapPin } from 'react-icons/fi'
import SectionWrapper, { SectionHeader } from './SectionWrapper'

const educationData = [
  {
    level: 'Bachelor of Engineering',
    field: 'Computer Science & Engineering',
    institution: 'KSR Institute for Engineering and Technology',
    location: 'Tamil Nadu, India',
    year: '2022 – 2026',
    grade: 'CGPA: 7.67',
    icon: '🎓',
    current: true,
    color: 'from-primary-500 to-accent-500',
  },
  {
    level: '12th Standard (HSC)',
    field: 'Higher Secondary Education',
    institution: 'Government Boys Higher Secondary School',
    location: 'T. Pettai',
    year: '2020 – 2022',
    grade: 'Percentage: 77.5%',
    icon: '📚',
    current: false,
    color: 'from-purple-500 to-primary-500',
  },
  {
    level: '10th Standard (SSLC)',
    field: 'Secondary Education',
    institution: 'Kongu Matric Higher Secondary School',
    location: 'Kunnathur',
    year: '2019 – 2020',
    grade: 'Percentage: 63.2%',
    icon: '🏫',
    current: false,
    color: 'from-accent-500 to-cyan-600',
  },
]

const EducationCard = ({ item, index }) => {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })
  const isLeft = index % 2 === 0

  return (
    <div className="relative flex items-center gap-0">
      {/* Desktop: alternating layout */}
      <motion.div
        ref={ref}
        initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.6, delay: index * 0.1 }}
        className={`hidden md:block w-[calc(50%-2rem)] ${isLeft ? 'pr-8 text-right' : 'ml-auto pl-8 text-left'}`}
      >
        <div className={`glass-card p-6 group ${isLeft ? 'ml-auto' : ''}`}>
          <div className={`flex items-start gap-4 ${isLeft ? 'flex-row-reverse' : ''}`}>
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center text-xl flex-shrink-0 shadow-lg`}>
              {item.icon}
            </div>
            <div className={isLeft ? 'text-right' : ''}>
              <div className="flex items-center gap-2 mb-1 flex-wrap" style={{ justifyContent: isLeft ? 'flex-end' : 'flex-start' }}>
                <h3 className="text-white font-bold text-lg">{item.level}</h3>
                {item.current && (
                  <span className="px-2 py-0.5 bg-green-500/10 border border-green-500/30 text-green-400 text-xs rounded-full">Current</span>
                )}
              </div>
              <p className="gradient-text font-semibold text-sm mb-2">{item.field}</p>
              <p className="text-slate-300 text-sm font-medium">{item.institution}</p>
              {item.grade && (
                <p className="text-primary-400 text-xs font-semibold mt-1">{item.grade}</p>
              )}
              <div className={`flex items-center gap-3 mt-2 text-slate-500 text-xs flex-wrap ${isLeft ? 'justify-end' : ''}`}>
                <span className="flex items-center gap-1"><FiMapPin size={11} />{item.location}</span>
                <span className="flex items-center gap-1"><FiCalendar size={11} />{item.year}</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Mobile: stacked layout */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: index * 0.1 }}
        className="md:hidden w-full"
      >
        <div className="glass-card p-5 flex items-start gap-4">
          <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center text-lg flex-shrink-0 shadow-lg`}>
            {item.icon}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <h3 className="text-white font-bold">{item.level}</h3>
              {item.current && (
                <span className="px-2 py-0.5 bg-green-500/10 border border-green-500/30 text-green-400 text-xs rounded-full">Current</span>
              )}
            </div>
            <p className="gradient-text font-semibold text-sm mb-1">{item.field}</p>
            <p className="text-slate-300 text-sm">{item.institution}</p>
            {item.grade && (
              <p className="text-primary-400 text-xs font-semibold mt-0.5">{item.grade}</p>
            )}
            <div className="flex items-center gap-3 mt-1.5 text-slate-500 text-xs flex-wrap">
              <span className="flex items-center gap-1"><FiMapPin size={11} />{item.location}</span>
              <span className="flex items-center gap-1"><FiCalendar size={11} />{item.year}</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

const Education = () => {
  return (
    <SectionWrapper id="education" className="bg-dark-800/30">
      <SectionHeader
        tag="Education"
        title="Academic Journey"
        subtitle="My educational background that laid the foundation for my technical expertise."
      />

      {/* Desktop timeline */}
      <div className="hidden md:block relative max-w-4xl mx-auto">
        {/* Center line */}
        <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary-500 via-accent-500 to-transparent" />

        <div className="space-y-10">
          {educationData.map((item, index) => (
            <div key={index} className="relative">
              {/* Center dot */}
              <div className="absolute left-1/2 -translate-x-1/2 top-6 w-4 h-4 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 border-2 border-dark-900 z-10 shadow-lg shadow-primary-500/40" />

              <EducationCard item={item} index={index} />
            </div>
          ))}
        </div>
      </div>

      {/* Mobile stacked */}
      <div className="md:hidden space-y-4">
        <div className="relative pl-6 border-l border-gradient-to-b from-primary-500 to-accent-500 space-y-4"
          style={{ borderImage: 'linear-gradient(180deg, #6366f1, #06b6d4) 1' }}>
          {educationData.map((item, index) => (
            <div key={index} className="relative">
              <div className="absolute -left-[1.6rem] top-5 w-3.5 h-3.5 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 border-2 border-dark-900 shadow-lg" />
              <EducationCard item={item} index={index} />
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}

export default Education
