import { useEffect, useRef } from 'react'

const ScrollProgress = () => {
  const barRef = useRef(null)

  useEffect(() => {
    const bar = barRef.current
    if (!bar) return

    const onScroll = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0
      bar.style.width = `${progress}%`
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="fixed top-0 left-0 w-full h-0.5 bg-transparent z-[9999]">
      <div
        ref={barRef}
        className="h-full bg-gradient-to-r from-primary-500 via-accent-400 to-accent-500 transition-none"
        style={{ width: '0%' }}
      />
    </div>
  )
}

export default ScrollProgress
