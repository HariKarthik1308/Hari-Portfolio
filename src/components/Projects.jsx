import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FiGithub, FiExternalLink, FiCode } from 'react-icons/fi'
import SectionWrapper, { SectionHeader } from './SectionWrapper'

const projects = [
  {
    title: 'Transport Management System',
    description:
      'A transportation management platform that automates vehicle, route, and trip management. Implements route scheduling and report generation for efficient operations.',
    tags: ['Python', 'Django', 'MySQL', 'HTML', 'CSS', 'Bootstrap'],
    emoji: '🚌',
    color: 'from-blue-500 to-primary-500',
    bgColor: 'bg-blue-500/5',
    borderColor: 'border-blue-500/20',
    github: 'https://github.com/HariKarthik1308',
    demo: null,
  },
  {
    title: 'Campus Resources Management System',
    description:
      'A full-stack web application built with React, Django, and MySQL for managing campus facilities. Features CRUD operations, authentication, and booking validation.',
    tags: ['React', 'Django', 'REST API', 'MySQL', 'Bootstrap'],
    emoji: '🏫',
    color: 'from-primary-500 to-violet-500',
    bgColor: 'bg-primary-500/5',
    borderColor: 'border-primary-500/20',
    github: 'https://github.com/HariKarthik1308',
    demo: null,
  },
  {
    title: 'Placement Management System',
    description:
      'A system to manage student profiles and job postings, with eligibility checking and interview scheduling to streamline the campus placement process.',
    tags: ['Python', 'Django', 'MySQL', 'HTML', 'CSS'],
    emoji: '💼',
    color: 'from-green-500 to-accent-500',
    bgColor: 'bg-green-500/5',
    borderColor: 'border-green-500/20',
    github: 'https://github.com/HariKarthik1308',
    demo: null,
  },
  {
    title: 'AI Handwritten Assignment Generator',
    description:
      'An innovative AI-powered application that converts digital content into realistic handwritten assignments. Leverages machine learning to simulate natural handwriting styles.',
    tags: ['Python', 'AI/ML', 'OpenCV', 'Flask', 'JavaScript'],
    emoji: '✍️',
    color: 'from-accent-500 to-cyan-600',
    bgColor: 'bg-accent-500/5',
    borderColor: 'border-accent-500/20',
    github: 'https://github.com/HariKarthik1308',
    demo: null,
  },
]

const ProjectCard = ({ project, index }) => {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className={`glass-card overflow-hidden group relative flex flex-col ${project.bgColor} border ${project.borderColor}`}
    >
      {/* Project image / banner */}
      <div className={`relative h-44 bg-gradient-to-br ${project.color} overflow-hidden`}>
        <div className="absolute inset-0 bg-dark-900/40" />
        {/* Abstract decoration */}
        <div className="absolute top-4 right-4 w-24 h-24 border border-white/10 rounded-full" />
        <div className="absolute bottom-4 left-4 w-16 h-16 border border-white/10 rounded-lg rotate-12" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-2">
          <span className="text-5xl">{project.emoji}</span>
        </div>

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-500/20 to-accent-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-3 mb-3">
          <h3 className="text-white font-bold text-lg leading-snug">{project.title}</h3>
          <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${project.color} flex items-center justify-center flex-shrink-0 opacity-80`}>
            <FiCode size={14} className="text-white" />
          </div>
        </div>

        <p className="text-slate-400 text-sm leading-relaxed mb-4 flex-1">{project.description}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tags.map((tag) => (
            <span key={tag} className="skill-tag text-xs">{tag}</span>
          ))}
        </div>

        {/* Actions */}
        <div className="flex gap-3 mt-auto">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg glass border border-white/10 text-slate-300 text-sm font-medium hover:text-white hover:border-primary-500/30 transition-all duration-200"
          >
            <FiGithub size={15} />
            GitHub
          </a>
          {project.demo ? (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 btn-primary flex items-center justify-center gap-2 py-2.5 text-sm"
            >
              <span className="flex items-center gap-2">
                <FiExternalLink size={14} />
                Live Demo
              </span>
            </a>
          ) : (
            <button
              disabled
              className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg bg-white/3 border border-white/5 text-slate-600 text-sm cursor-not-allowed"
            >
              <FiExternalLink size={14} />
              Coming Soon
            </button>
          )}
        </div>
      </div>
    </motion.div>
  )
}

const Projects = () => {
  return (
    <SectionWrapper id="projects">
      <SectionHeader
        tag="Projects"
        title="Featured Projects"
        subtitle="A selection of projects that showcase my skills and passion for building great software."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {projects.map((project, i) => (
          <ProjectCard key={project.title} project={project} index={i} />
        ))}
      </div>

      {/* More projects link */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
        className="text-center mt-10"
      >
        <a
          href="https://github.com/HariKarthik1308"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-outline inline-flex items-center gap-2"
        >
          <FiGithub size={16} />
          View All Projects on GitHub
        </a>
      </motion.div>
    </SectionWrapper>
  )
}

export default Projects
