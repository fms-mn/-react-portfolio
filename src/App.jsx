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
    <>
      <a
        href="#main"
        className="fixed left-4 top-3 z-[100] -translate-y-20 rounded-[2px] bg-ink px-4 py-2 text-xs font-medium text-paper transition-transform focus:translate-y-0"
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

      <footer className="border-t border-line bg-paper py-8">
        <div className="wrap flex flex-wrap items-center justify-between gap-4 text-[0.82rem] text-muted">
          <p>
            <strong className="font-medium text-ink">Benedict Tanghal</strong> — Software Developer
          </p>
          <nav className="flex flex-wrap gap-6" aria-label="Footer navigation">
            <a href="#about" className="transition-colors hover:text-ink">About</a>
            <a href="#projects" className="transition-colors hover:text-ink">Work</a>
            <a href="#certifications" className="transition-colors hover:text-ink">Credentials</a>
            <a href="#contact" className="transition-colors hover:text-ink">Contact</a>
          </nav>
          <p>© {new Date().getFullYear()} Benedict Tanghal</p>
        </div>
      </footer>

      <BackToTop />
    </>
  )
}
