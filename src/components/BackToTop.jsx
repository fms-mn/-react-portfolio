import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { FAST_EASE } from './Motion'

export default function BackToTop() {
  const [visible, setVisible] = useState(false)
  const prefersReduced = useReducedMotion()

  useEffect(() => {
    let rafId = 0
    const onScroll = () => {
      if (rafId) return
      rafId = requestAnimationFrame(() => {
        rafId = 0
        const next = window.scrollY > 520
        setVisible((prev) => (prev === next ? prev : next))
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' })}
          aria-label="Back to top"
          initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.92 }}
          animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.94 }}
          transition={{ duration: 0.24, ease: FAST_EASE }}
          className="group fixed bottom-5 right-5 z-40 grid size-11 place-items-center rounded-[8px] border border-line-strong bg-card text-ink shadow-[var(--shadow-soft)] transition-[border-color,color,box-shadow] duration-200 hover:border-accent hover:text-accent hover:shadow-[var(--shadow-lifted)] sm:bottom-6 sm:right-6"
        >
          <ArrowUp
            size={17}
            strokeWidth={1.75}
            className="transition-transform duration-200 ease-out group-hover:-translate-y-0.5"
          />
        </motion.button>
      )}
    </AnimatePresence>
  )
}
