import { motion } from 'framer-motion'
import { Link } from 'react-scroll'
import { FiGithub, FiLinkedin, FiMail, FiHeart } from 'react-icons/fi'

const Footer = () => {
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-white/5 bg-dark-900/80 backdrop-blur-xl">
      {/* Gradient top border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo & tagline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center md:items-start gap-2 text-center md:text-left"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shadow-lg shadow-primary-500/30">
                <span className="text-white font-black text-lg">H</span>
              </div>
              <span className="font-bold text-white text-lg">
                Hari <span className="gradient-text">N</span>
              </span>
            </div>
            <p className="text-slate-500 text-xs max-w-xs">
              Aspiring Software Developer | Web Developer | Problem Solver
            </p>
          </motion.div>

          {/* Nav links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="flex flex-wrap gap-x-6 gap-y-2 justify-center text-sm text-slate-500"
          >
            {['hero', 'about', 'education', 'experience', 'skills', 'projects', 'certifications', 'contact'].map((s) => (
              <Link
                key={s}
                to={s}
                smooth
                duration={600}
                className="hover:text-primary-400 transition-colors cursor-pointer capitalize"
              >
                {s === 'hero' ? 'Home' : s}
              </Link>
            ))}
          </motion.div>

          {/* Social */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-3"
          >
            {[
              { icon: FiGithub, href: 'https://github.com/HariKarthik1308', label: 'GitHub' },
              { icon: FiLinkedin, href: 'https://www.linkedin.com/in/hari-n-441843273', label: 'LinkedIn' },
              { icon: FiMail, href: 'mailto:harikarthik437@gmail.com', label: 'Email' },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-9 h-9 rounded-lg glass border border-white/8 flex items-center justify-center text-slate-400 hover:text-white hover:border-primary-500/30 transition-all"
              >
                <Icon size={16} />
              </a>
            ))}
          </motion.div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 text-center">
          <p className="text-slate-600 text-xs">
            Designed and Developed by{' '}
            <span className="gradient-text font-semibold">Hari N</span>
          </p>
          <p className="text-slate-600 text-xs flex items-center gap-1.5">
            Made with <FiHeart size={11} className="text-red-400" /> using React &amp; Tailwind CSS
          </p>
          <p className="text-slate-600 text-xs">
            &copy; {year} Hari N. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
