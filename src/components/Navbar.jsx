import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import ThemeToggle from './ThemeToggle'
import { EDITORIAL_EASE, FAST_EASE } from './Motion'

const links = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Work' },
  { id: 'certifications', label: 'Credentials' },
  { id: 'contact', label: 'Contact' },
]

export default function Navbar({ theme, onThemeToggle }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  const prefersReduced = useReducedMotion()

  const { scrollYProgress } = useScroll()
  const progressX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  })

  useEffect(() => {
    let rafId = 0
    const onScroll = () => {
      if (rafId) return
      rafId = requestAnimationFrame(() => {
        rafId = 0
        const y = window.scrollY
        const next = y > 16
        setScrolled((prev) => (prev === next ? prev : next))
        if (y < 260) setActive('')
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    const sections = links.map(({ id }) => document.getElementById(id)).filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActive(visible.target.id)
      },
      { rootMargin: '-22% 0px -54%', threshold: [0.05, 0.25, 0.5] },
    )
    sections.forEach((section) => observer.observe(section))

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      observer.disconnect()
    }
  }, [])

  useEffect(() => {
    if (!open) return undefined
    const onKey = (event) => event.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled
          ? 'border-line-strong/80 bg-paper/88 backdrop-blur-md'
          : 'border-line bg-paper/95'
      }`}
    >
      <nav className="wrap flex h-[74px] items-center justify-between gap-6" aria-label="Main navigation">
        <a
          href="#top"
          className="group inline-flex items-baseline font-serif text-[1.52rem] font-semibold tracking-[-0.025em] text-ink transition-colors duration-200 hover:text-accent"
          aria-label="Benedict Tanghal, home"
        >
          <span>Benedict</span>
          <span className="text-accent transition-transform duration-300 group-hover:translate-x-0.5">.</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map(({ id, label }) => {
            const isCurrent = active === id
            return (
              <a
                key={id}
                href={`#${id}`}
                aria-current={isCurrent ? 'page' : undefined}
                className={`relative py-2 text-[0.86rem] font-medium transition-colors duration-200 ${
                  isCurrent ? 'text-ink' : 'text-muted hover:text-ink'
                }`}
              >
                {label}
                {isCurrent && (
                  <motion.span
                    layoutId="nav-active-indicator"
                    className="absolute inset-x-0 -bottom-[1px] h-[2px] rounded-full bg-accent"
                    transition={
                      prefersReduced
                        ? { duration: 0.12 }
                        : { type: 'spring', stiffness: 380, damping: 34 }
                    }
                  />
                )}
              </a>
            )
          })}
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href="#contact"
            className="hidden min-h-[38px] items-center rounded-[6px] border border-line-strong px-3.5 text-[0.8rem] font-medium text-ink transition-[border-color,color,background-color] duration-200 hover:border-accent hover:bg-accent-tint hover:text-accent sm:inline-flex"
          >
            Get in touch
          </a>
          <ThemeToggle theme={theme} onToggle={onThemeToggle} />
          <button
            type="button"
            className="grid size-10 place-items-center rounded-[6px] border border-line bg-paper text-ink transition-[border-color,background-color] duration-200 hover:border-line-strong hover:bg-surface md:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X size={18} strokeWidth={1.75} /> : <Menu size={18} strokeWidth={1.75} />}
          </button>
        </div>
      </nav>

      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-[-1px] h-[1.5px] origin-left bg-accent/80"
        style={{ scaleX: prefersReduced ? 0 : progressX }}
      />

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
            animate={prefersReduced ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
            className="overflow-hidden border-t border-line bg-paper md:hidden"
          >
            <div className="wrap grid divide-y divide-line py-2">
              {links.map(({ id, label }, index) => (
                <motion.a
                  key={id}
                  href={`#${id}`}
                  onClick={() => setOpen(false)}
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.24,
                    delay: prefersReduced ? 0 : index * 0.04,
                    ease: FAST_EASE,
                  }}
                  className={`flex items-center justify-between py-4 text-[0.98rem] font-medium transition-colors hover:text-accent ${
                    active === id ? 'text-accent' : 'text-ink'
                  }`}
                >
                  <span>{label}</span>
                  <span className="font-mono text-xs tabular-nums-meta text-subtle">
                    0{index + 1}
                  </span>
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
