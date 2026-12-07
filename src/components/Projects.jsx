import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight, ShieldCheck, X } from 'lucide-react'
import { projects } from '../data/projects'
import ProjectCard from './ProjectCard'
import SectionTitle from './SectionTitle'
import { EDITORIAL_EASE, FAST_EASE } from './Motion'

const FILTERS = ['All', 'Live Website', 'Web App', 'Electron App']

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [selectedIndex, setSelectedIndex] = useState(null)
  const [slideDir, setSlideDir] = useState(0)
  const closeRef = useRef(null)
  const triggerRef = useRef(null)
  const prefersReduced = useReducedMotion()

  const visibleProjects = useMemo(() => {
    if (activeFilter === 'All') return projects
    return projects.filter((item) => item.type === activeFilter)
  }, [activeFilter])

  const featured =
    activeFilter === 'All' ? visibleProjects.find((item) => item.featured) : null
  const gridItems = featured
    ? visibleProjects.filter((item) => !item.featured)
    : visibleProjects

  const selected = selectedIndex !== null ? projects[selectedIndex] : null

  const openProject = (project) => {
    triggerRef.current = document.activeElement
    const idx = projects.findIndex((p) => p.title === project.title)
    setSlideDir(0)
    setSelectedIndex(idx >= 0 ? idx : 0)
  }

  const closeModal = useCallback(() => {
    setSelectedIndex(null)
    requestAnimationFrame(() => triggerRef.current?.focus?.())
  }, [])

  const stepProject = useCallback((direction) => {
    setSlideDir(direction)
    setSelectedIndex((current) => {
      if (current === null) return null
      return (current + direction + projects.length) % projects.length
    })
  }, [])

  useEffect(() => {
    if (selectedIndex === null) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') closeModal()
      else if (event.key === 'ArrowRight') stepProject(1)
      else if (event.key === 'ArrowLeft') stepProject(-1)
    }

    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth
    const prevOverflow = document.body.style.overflow
    const prevPadding = document.body.style.paddingRight

    document.body.style.overflow = 'hidden'
    if (scrollbarWidth > 0) document.body.style.paddingRight = `${scrollbarWidth}px`

    window.addEventListener('keydown', onKey)
    closeRef.current?.focus()

    return () => {
      document.body.style.overflow = prevOverflow
      document.body.style.paddingRight = prevPadding
      window.removeEventListener('keydown', onKey)
    }
  }, [selectedIndex, closeModal, stepProject])

  const countFor = (filter) =>
    filter === 'All'
      ? projects.length
      : projects.filter((item) => item.type === filter).length

  return (
    <section id="projects" className="border-b border-line bg-paper">
      <div className="wrap section-pad">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6 lg:mb-12">
          <SectionTitle
            title="Selected work"
            description="Production websites and internal operations tools built for accounting, payroll, attendance, leave, and review workflows."
          />
          <a
            href="https://github.com/fms-mn"
            target="_blank"
            rel="noreferrer"
            className="link-underline group"
          >
            <span>View GitHub</span>
            <ArrowUpRight
              size={14}
              strokeWidth={1.75}
              className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by type"
          className="mb-9 flex flex-wrap items-center gap-2 border-b border-line pb-5"
        >
          {FILTERS.map((filter) => {
            const isSelected = activeFilter === filter
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveFilter(filter)}
                className={`relative inline-flex min-h-[38px] items-center gap-2 rounded-[6px] px-3.5 text-[0.82rem] font-medium transition-colors duration-200 ${
                  isSelected ? 'text-paper' : 'text-muted hover:text-ink'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="project-filter-pill"
                    aria-hidden="true"
                    className="absolute inset-0 rounded-[6px] bg-ink"
                    transition={
                      prefersReduced
                        ? { duration: 0.12 }
                        : { type: 'spring', stiffness: 420, damping: 34 }
                    }
                  />
                )}
                <span className="relative z-10">{filter}</span>
                <span
                  className={`relative z-10 font-mono text-[0.7rem] tabular-nums-meta ${
                    isSelected ? 'text-paper/75' : 'text-subtle'
                  }`}
                >
                  {countFor(filter)}
                </span>
              </button>
            )
          })}
        </div>

        {featured && <ProjectCard project={featured} onSelect={openProject} index={0} />}

        <div className="grid gap-7 md:grid-cols-2 lg:gap-9">
          {gridItems.map((project, idx) => (
            <ProjectCard
              key={project.title}
              project={project}
              onSelect={openProject}
              index={idx}
            />
          ))}
        </div>

        <p className="mt-9 flex items-center gap-2.5 text-[0.82rem] text-subtle">
          <ShieldCheck size={15} strokeWidth={1.65} className="shrink-0 text-accent" aria-hidden="true" />
          Internal system screenshots (02–05) have company and employee details redacted. Select any project to inspect it at full width.
        </p>
      </div>

      {/* Project Dossier Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            key="project-lightbox-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: FAST_EASE }}
            className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-black/72 p-4 backdrop-blur-[4px] sm:p-6"
            onMouseDown={(event) => event.target === event.currentTarget && closeModal()}
            role="presentation"
          >
            <motion.div
              key="project-lightbox-panel"
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.97 }}
              animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
              className="relative my-auto w-full max-w-[1080px] overflow-hidden rounded-[14px] border border-line-strong bg-card shadow-[var(--shadow-modal)]"
            >
              {/* Top utility bar */}
              <div className="flex items-center justify-between gap-4 border-b border-line bg-paper/75 px-5 py-3.5 sm:px-7">
                <div className="flex items-center gap-3 font-mono text-[0.74rem] uppercase tracking-[0.1em] tabular-nums-meta text-subtle">
                  <span className="text-accent">{selected.number}</span>
                  <span>/</span>
                  <span>0{projects.length}</span>
                  <span className="hidden text-line-strong sm:inline">—</span>
                  <span className="hidden sm:inline">{selected.type}</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => stepProject(-1)}
                    aria-label="Previous project"
                    className="grid size-9 place-items-center rounded-[6px] border border-line bg-card text-ink transition-[border-color,color,background-color] duration-200 hover:border-accent hover:bg-accent-tint hover:text-accent"
                  >
                    <ArrowLeft size={15} strokeWidth={1.75} />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepProject(1)}
                    aria-label="Next project"
                    className="grid size-9 place-items-center rounded-[6px] border border-line bg-card text-ink transition-[border-color,color,background-color] duration-200 hover:border-accent hover:bg-accent-tint hover:text-accent"
                  >
                    <ArrowRight size={15} strokeWidth={1.75} />
                  </button>
                  <button
                    ref={closeRef}
                    type="button"
                    onClick={closeModal}
                    aria-label="Close project details"
                    className="ml-1 grid size-9 place-items-center rounded-[6px] border border-line bg-card text-ink transition-[border-color,background-color] duration-200 hover:border-ink hover:bg-surface"
                  >
                    <X size={16} strokeWidth={1.75} />
                  </button>
                </div>
              </div>

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={selected.title}
                  initial={
                    prefersReduced
                      ? { opacity: 0 }
                      : { opacity: 0, x: slideDir === 0 ? 0 : slideDir * 22 }
                  }
                  animate={{ opacity: 1, x: 0 }}
                  exit={
                    prefersReduced
                      ? { opacity: 0 }
                      : { opacity: 0, x: slideDir === 0 ? 0 : slideDir * -22 }
                  }
                  transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
                  className="grid lg:grid-cols-[1.35fr_0.75fr]"
                >
                  <div className="flex items-center justify-center border-b border-line bg-surface p-5 sm:p-7 lg:border-b-0 lg:border-r">
                    <img
                      src={`${import.meta.env.BASE_URL}${selected.image}`}
                      alt={`${selected.title} preview`}
                      width={selected.width}
                      height={selected.height}
                      className="max-h-[540px] w-full rounded-[8px] bg-white object-contain shadow-[var(--shadow-soft)] ring-1 ring-black/[0.06]"
                    />
                  </div>

                  <div className="flex flex-col p-6 sm:p-8">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[0.72rem] uppercase tracking-[0.12em] text-accent">
                        {selected.type}
                      </span>
                      {selected.domain && (
                        <span className="rounded-[5px] bg-accent-tint px-2 py-0.5 font-mono text-[0.7rem] text-accent">
                          {selected.domain}
                        </span>
                      )}
                    </div>

                    <h3
                      id="project-modal-title"
                      className="mt-3 font-serif text-[2rem] font-medium leading-[1.12] tracking-[-0.02em] text-ink"
                    >
                      {selected.title}
                    </h3>
                    <p className="mt-4 text-[0.93rem] leading-[1.72] text-muted">
                      {selected.description}
                    </p>

                    <div className="mt-7 border-t border-line pt-5">
                      <p className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-subtle">
                        Key features
                      </p>
                      <ul className="mt-3.5 space-y-2.5 text-[0.9rem] text-ink">
                        {selected.highlights.map((item) => (
                          <li key={item} className="flex items-center gap-2.5">
                            <span className="text-accent" aria-hidden="true">—</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {selected.liveUrl ? (
                      <div className="mt-auto pt-8">
                        <a
                          href={selected.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-solid w-full sm:w-auto"
                        >
                          Visit live site <ArrowUpRight size={15} strokeWidth={1.75} />
                        </a>
                      </div>
                    ) : (
                      <p className="mt-auto pt-8 text-[0.78rem] leading-[1.6] text-subtle">
                        Confidential company and employee details are intentionally obscured.
                      </p>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
