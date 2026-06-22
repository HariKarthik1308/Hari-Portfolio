import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FiMail, FiGithub, FiLinkedin, FiSend, FiUser, FiMessageSquare, FiCheckCircle } from 'react-icons/fi'
import SectionWrapper, { SectionHeader } from './SectionWrapper'

const contactLinks = [
  {
    icon: FiMail,
    label: 'Email',
    value: 'harikarthik437@gmail.com',
    href: 'mailto:harikarthik437@gmail.com',
    color: 'from-red-500 to-orange-500',
    bg: 'bg-red-500/5',
    border: 'border-red-500/20',
  },
  {
    icon: FiGithub,
    label: 'GitHub',
    value: 'github.com/HariKarthik1308',
    href: 'https://github.com/HariKarthik1308',
    color: 'from-slate-400 to-slate-600',
    bg: 'bg-slate-500/5',
    border: 'border-slate-500/20',
  },
  {
    icon: FiLinkedin,
    label: 'LinkedIn',
    value: 'linkedin.com/in/hari-n-441843273',
    href: 'https://www.linkedin.com/in/hari-n-441843273',
    color: 'from-blue-500 to-blue-700',
    bg: 'bg-blue-500/5',
    border: 'border-blue-500/20',
  },
]

const Contact = () => {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    setSending(true)
    setTimeout(() => {
      setSending(false)
      setSubmitted(true)
      setForm({ name: '', email: '', subject: '', message: '' })
    }, 1500)
  }

  return (
    <SectionWrapper id="contact">
      <SectionHeader
        tag="Contact"
        title="Get In Touch"
        subtitle="Have a project in mind or want to discuss opportunities? I'd love to hear from you."
      />

      <div className="grid lg:grid-cols-2 gap-10 max-w-6xl mx-auto">
        {/* Left — Info */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, x: -40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="space-y-6"
        >
          <div className="glass-card p-7 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-primary-500/5 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10">
              <h3 className="text-white font-bold text-xl mb-2">Let's Work Together</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                I'm currently looking for new opportunities. Whether you have a question, a project idea,
                or just want to say hi — my inbox is always open!
              </p>

              {/* Contact links */}
              <div className="space-y-3">
                {contactLinks.map(({ icon: Icon, label, value, href, color, bg, border }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center gap-4 p-4 rounded-xl ${bg} border ${border} hover:border-primary-500/30 transition-all group`}
                  >
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform`}>
                      <Icon size={18} className="text-white" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-slate-500 text-xs">{label}</p>
                      <p className="text-slate-300 text-sm font-medium truncate">{value}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Availability card */}
          <div className="glass-card p-5 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center flex-shrink-0">
              <span className="text-2xl">🟢</span>
            </div>
            <div>
              <p className="text-white font-semibold text-sm">Currently Available</p>
              <p className="text-slate-500 text-xs mt-0.5">Open to internships, freelance, and full-time roles</p>
            </div>
          </div>
        </motion.div>

        {/* Right — Form */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <div className="glass-card p-7 relative overflow-hidden">
            <div className="absolute bottom-0 right-0 w-48 h-48 bg-accent-500/5 rounded-full blur-3xl pointer-events-none" />

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center h-full py-12 text-center gap-4"
              >
                <div className="w-16 h-16 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center">
                  <FiCheckCircle size={28} className="text-green-400" />
                </div>
                <h3 className="text-white font-bold text-xl">Message Sent!</h3>
                <p className="text-slate-400 text-sm max-w-xs">
                  Thanks for reaching out. I'll get back to you as soon as possible.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="btn-outline text-sm py-2 px-5 mt-2"
                >
                  Send Another
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="relative z-10 space-y-4">
                <h3 className="text-white font-bold text-xl mb-5">Send a Message</h3>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-slate-400 text-xs font-medium mb-1.5 block">Your Name</label>
                    <div className="relative">
                      <FiUser size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        placeholder="John Doe"
                        className="w-full bg-white/3 border border-white/8 rounded-lg pl-9 pr-4 py-3 text-white text-sm placeholder:text-slate-600 focus:outline-none focus:border-primary-500/50 focus:bg-white/5 transition-all"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-slate-400 text-xs font-medium mb-1.5 block">Email Address</label>
                    <div className="relative">
                      <FiMail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        placeholder="john@example.com"
                        className="w-full bg-white/3 border border-white/8 rounded-lg pl-9 pr-4 py-3 text-white text-sm placeholder:text-slate-600 focus:outline-none focus:border-primary-500/50 focus:bg-white/5 transition-all"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="text-slate-400 text-xs font-medium mb-1.5 block">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    required
                    placeholder="Project collaboration, opportunity..."
                    className="w-full bg-white/3 border border-white/8 rounded-lg px-4 py-3 text-white text-sm placeholder:text-slate-600 focus:outline-none focus:border-primary-500/50 focus:bg-white/5 transition-all"
                  />
                </div>

                <div>
                  <label className="text-slate-400 text-xs font-medium mb-1.5 block">Message</label>
                  <div className="relative">
                    <FiMessageSquare size={14} className="absolute left-3 top-3.5 text-slate-500" />
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      placeholder="Tell me about your project or opportunity..."
                      className="w-full bg-white/3 border border-white/8 rounded-lg pl-9 pr-4 py-3 text-white text-sm placeholder:text-slate-600 focus:outline-none focus:border-primary-500/50 focus:bg-white/5 transition-all resize-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={sending}
                  className="btn-primary w-full flex items-center justify-center gap-2 py-3"
                >
                  <span className="flex items-center gap-2">
                    {sending ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                          className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                        />
                        Sending...
                      </>
                    ) : (
                      <>
                        <FiSend size={15} />
                        Send Message
                      </>
                    )}
                  </span>
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  )
}

export default Contact
