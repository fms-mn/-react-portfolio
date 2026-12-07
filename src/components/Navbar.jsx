import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import ThemeToggle from './ThemeToggle'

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

  useEffect(() => {
    let rafId = 0
    const onScroll = () => {
      if (rafId) return
      rafId = requestAnimationFrame(() => {
        rafId = 0
        const next = window.scrollY > 12
        setScrolled((prev) => (prev === next ? prev : next))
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
      { rootMargin: '-25% 0px -55%', threshold: [0.05, 0.25, 0.5] },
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
      className={`sticky top-0 z-50 border-b bg-paper/95 transition-[border-color] duration-200 ${
        scrolled ? 'border-line-strong' : 'border-line'
      }`}
    >
      <nav className="wrap flex h-[74px] items-center justify-between gap-6" aria-label="Main navigation">
        <a
          href="#top"
          className="font-serif text-[1.5rem] font-semibold tracking-[-0.02em] text-ink"
          aria-label="Benedict Tanghal, home"
        >
          Benedict<span className="text-accent">.</span>
        </a>

        <div className="hidden items-center gap-9 md:flex">
          {links.map(({ id, label }) => {
            const isCurrent = active === id
            return (
              <a
                key={id}
                href={`#${id}`}
                aria-current={isCurrent ? 'page' : undefined}
                className={`relative py-1 text-[0.86rem] font-medium transition-colors duration-200 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-accent after:transition-transform after:duration-200 ${
                  isCurrent
                    ? 'text-ink after:scale-x-100'
                    : 'text-muted hover:text-ink after:scale-x-0 hover:after:scale-x-100'
                }`}
              >
                {label}
              </a>
            )
          })}
        </div>

        <div className="flex items-center gap-2.5">
          <ThemeToggle theme={theme} onToggle={onThemeToggle} />
          <button
            type="button"
            className="grid size-10 place-items-center rounded-[2px] border border-line text-ink transition-[border-color] duration-200 hover:border-ink md:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X size={18} strokeWidth={1.75} /> : <Menu size={18} strokeWidth={1.75} />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        className={`overflow-hidden border-t border-line bg-paper transition-[max-height,opacity] duration-200 ease-out md:hidden ${
          open ? 'max-h-80 opacity-100' : 'max-h-0 border-t-0 opacity-0'
        }`}
        aria-hidden={!open}
      >
        <div className="wrap grid divide-y divide-line py-2">
          {links.map(({ id, label }, index) => (
            <a
              key={id}
              href={`#${id}`}
              tabIndex={open ? 0 : -1}
              onClick={() => setOpen(false)}
              className="flex items-center justify-between py-3.5 text-[0.95rem] font-medium text-ink transition-colors hover:text-accent"
            >
              <span>{label}</span>
              <span className="font-mono text-xs text-subtle">0{index + 1}</span>
            </a>
          ))}
        </div>
      </div>
    </header>
  )
}
