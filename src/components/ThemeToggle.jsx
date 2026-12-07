import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Moon, Sun } from 'lucide-react'
import { FAST_EASE } from './Motion'

export default function ThemeToggle({ theme, onToggle }) {
  const dark = theme === 'dark'
  const prefersReduced = useReducedMotion()

  return (
    <button
      type="button"
      onClick={onToggle}
      className="group relative grid size-10 place-items-center overflow-hidden rounded-[6px] border border-line bg-paper text-muted transition-[border-color,color] duration-200 hover:border-line-strong hover:bg-surface hover:text-ink"
      aria-label={`Switch to ${dark ? 'light' : 'dark'} mode`}
      title={`Switch to ${dark ? 'light' : 'dark'} mode`}
    >
      <AnimatePresence initial={false}>
        <motion.span
          key={dark ? 'sun' : 'moon'}
          className="absolute inset-0 grid place-items-center"
          initial={prefersReduced ? { opacity: 0 } : { opacity: 0, rotate: -35, scale: 0.78 }}
          animate={prefersReduced ? { opacity: 1 } : { opacity: 1, rotate: 0, scale: 1 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0, rotate: 35, scale: 0.78 }}
          transition={{ duration: prefersReduced ? 0.12 : 0.22, ease: FAST_EASE }}
        >
          {dark ? <Sun size={16} strokeWidth={1.75} /> : <Moon size={16} strokeWidth={1.75} />}
        </motion.span>
      </AnimatePresence>
    </button>
  )
}
