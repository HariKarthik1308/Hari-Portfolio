import { motion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import { Link } from 'react-scroll'
import { FiGithub, FiLinkedin, FiMail, FiDownload, FiArrowDown } from 'react-icons/fi'

const Hero = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
    >
      {/* Background gradients */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-600/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:gap-16">

          {/* Text content */}
          <motion.div
            className="flex-1 text-center lg:text-left"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            {/* Badge */}
            <motion.div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-primary-500/20 text-primary-400 text-xs font-medium mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              Available for opportunities
            </motion.div>

            {/* Name */}
            <motion.h1
              className="text-5xl sm:text-6xl lg:text-7xl font-black text-white mb-4 leading-none tracking-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
            >
              Hi, I&apos;m{' '}
              <span className="gradient-text">Hari N</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              className="text-slate-400 text-lg mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              Computer Science &amp; Engineering Student
            </motion.p>

            {/* Typing effect */}
            <motion.div
              className="text-xl sm:text-2xl font-semibold mb-6 h-8 flex items-center justify-center lg:justify-start gap-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <span className="text-slate-400">I&apos;m a</span>
              <span className="gradient-text">
                <TypeAnimation
                  sequence={[
                    'Software Developer',
                    2000,
                    'Web Developer',
                    2000,
                    'Web Designer',
                    2000,
                    'Problem Solver',
                    2000,
                  ]}
                  wrapper="span"
                  speed={50}
                  repeat={Infinity}
                />
              </span>
            </motion.div>

            {/* Description */}
            <motion.p
              className="text-slate-400 text-base leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              I am a passionate Computer Science and Engineering student with a strong interest in software development,
              web development, and emerging technologies. I enjoy building user-friendly applications and continuously
              learning new technologies. Currently seeking opportunities to grow as a software professional.
            </motion.p>

            {/* Buttons */}
            <motion.div
              className="flex flex-wrap gap-3 justify-center lg:justify-start mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              <a href="/Hari-N-Resume.pdf" download="Hari-N-Resume.pdf" className="btn-primary flex items-center gap-2">
                <FiDownload size={16} />
                <span>Download Resume</span>
              </a>
              <Link to="contact" smooth duration={600}>
                <button className="btn-outline flex items-center gap-2">
                  <FiMail size={16} />
                  Contact Me
                </button>
              </Link>
            </motion.div>

            {/* Social icons */}
            <motion.div
              className="flex items-center gap-4 justify-center lg:justify-start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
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
                  className="w-10 h-10 rounded-lg glass border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-primary-500/50 hover:bg-primary-500/10 transition-all duration-200"
                >
                  <Icon size={18} />
                </a>
              ))}
              <span className="text-slate-600 text-sm">Let&apos;s connect</span>
            </motion.div>
          </motion.div>

          {/* Profile image */}
          <motion.div
            className="flex-shrink-0"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.8, ease: 'easeOut' }}
          >
            <div className="relative w-56 h-56 sm:w-72 sm:h-72 lg:w-80 lg:h-80">
              {/* Rotating ring */}
              <motion.div
                className="absolute inset-0 rounded-full border-2 border-dashed border-primary-500/30"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              />
              <motion.div
                className="absolute -inset-4 rounded-full border border-accent-500/20"
                animate={{ rotate: -360 }}
                transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
              />

              {/* Glow */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary-500/20 to-accent-500/20 blur-2xl" />

              {/* Avatar */}
              <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-white/10 bg-gradient-to-br from-dark-700 to-dark-800">
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shadow-xl">
                    <span className="text-white font-black text-4xl sm:text-5xl">H</span>
                  </div>
                  <p className="text-slate-400 text-xs font-medium tracking-widest">HARI N</p>
                </div>

                {/* Shimmer overlay */}
                <div className="absolute inset-0 shimmer opacity-50" />
              </div>

              {/* Floating badges */}
              <motion.div
                className="absolute -top-2 -right-4 px-2.5 py-1 rounded-lg glass border border-green-500/30 text-green-400 text-xs font-semibold flex items-center gap-1.5 shadow-lg"
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                Open to Work
              </motion.div>

              <motion.div
                className="absolute -bottom-2 -left-4 px-2.5 py-1 rounded-lg glass border border-primary-500/30 text-primary-400 text-xs font-semibold shadow-lg"
                animate={{ y: [5, -5, 5] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
              >
                💻 CS Student
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <span className="text-slate-600 text-xs tracking-widest uppercase">Scroll</span>
          <Link to="about" smooth duration={600} className="cursor-pointer">
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              className="w-8 h-8 rounded-full glass border border-white/10 flex items-center justify-center text-slate-400 hover:text-white transition-colors"
            >
              <FiArrowDown size={14} />
            </motion.div>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
