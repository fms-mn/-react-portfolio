import { MotionConfig } from 'framer-motion'
import { useTheme } from './hooks/useTheme'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import BackToTop from './components/BackToTop'

export default function App() {
  const { theme, toggleTheme } = useTheme()

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="fixed left-4 top-3 z-[100] -translate-y-20 rounded-[6px] bg-ink px-4 py-2 text-xs font-medium text-paper transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>

      <Navbar theme={theme} onThemeToggle={toggleTheme} />

      <main id="main">
        <Hero />
        <About />
        <Projects />
        <Certifications />
        <Contact />
      </main>

      <footer className="border-t border-line bg-surface/65 py-10">
        <div className="wrap flex flex-wrap items-center justify-between gap-6 text-[0.84rem] text-muted">
          <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
            <a
              href="#top"
              className="font-serif text-[1.15rem] font-semibold tracking-[-0.02em] text-ink transition-colors hover:text-accent"
            >
              Benedict Tanghal
            </a>
            <span className="text-line-strong" aria-hidden="true">/</span>
            <span>Software Developer · Batangas, PH</span>
          </div>

          <nav className="flex flex-wrap gap-6" aria-label="Footer navigation">
            <a href="#about" className="transition-colors hover:text-accent">About</a>
            <a href="#projects" className="transition-colors hover:text-accent">Work</a>
            <a href="#certifications" className="transition-colors hover:text-accent">Credentials</a>
            <a href="#contact" className="transition-colors hover:text-accent">Contact</a>
          </nav>

          <p className="tabular-nums-meta text-[0.8rem] text-subtle">
            © {new Date().getFullYear()} Benedict Tanghal
          </p>
        </div>
      </footer>

      <BackToTop />
    </MotionConfig>
  )
}
