import { motion, AnimatePresence } from 'framer-motion'

const LoadingScreen = () => {
  return (
    <AnimatePresence>
      <motion.div
        className="loading-screen"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, scale: 1.1 }}
        transition={{ duration: 0.6, ease: 'easeInOut' }}
      >
        <div className="flex flex-col items-center gap-8">
          {/* Logo / Monogram */}
          <motion.div
            className="relative w-24 h-24"
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 opacity-20 blur-xl" />
            <div className="relative w-full h-full rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
              <span className="text-white font-black text-4xl">H</span>
            </div>
          </motion.div>

          {/* Name */}
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <h1 className="text-2xl font-bold text-white tracking-widest">HARI N</h1>
            <p className="text-primary-400 text-sm mt-1 tracking-wider">Portfolio</p>
          </motion.div>

          {/* Loading bar */}
          <motion.div
            className="w-48 h-0.5 bg-dark-600 rounded-full overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <motion.div
              className="h-full bg-gradient-to-r from-primary-500 to-accent-500 rounded-full"
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ delay: 0.7, duration: 1.5, ease: 'easeInOut' }}
            />
          </motion.div>

          {/* Loading text */}
          <motion.p
            className="text-dark-500 text-xs tracking-widest uppercase"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0] }}
            transition={{ delay: 0.8, duration: 1.5, repeat: Infinity }}
          >
            Loading...
          </motion.p>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}

export default LoadingScreen
