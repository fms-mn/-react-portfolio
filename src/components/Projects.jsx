import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, ShieldCheck, X } from 'lucide-react'
import { projects } from '../data/projects'
import ProjectCard from './ProjectCard'
import SectionTitle from './SectionTitle'

export default function Projects() {
  const [selected, setSelected] = useState(null)
  const closeRef = useRef(null)
  const triggerRef = useRef(null)

  const featured = projects.find((item) => item.featured)
  const rest = projects.filter((item) => !item.featured)

  const openProject = (project) => {
    triggerRef.current = document.activeElement
    setSelected(project)
  }

  const closeModal = () => {
    setSelected(null)
    requestAnimationFrame(() => triggerRef.current?.focus?.())
  }

  useEffect(() => {
    if (!selected) return undefined
    const onKey = (event) => event.key === 'Escape' && closeModal()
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
  }, [selected])

  return (
    <section id="projects" className="cv-section border-b border-line bg-paper">
      <div className="wrap section-pad">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6 lg:mb-14">
          <SectionTitle eyebrow="02 / Selected Work" title="Selected projects" />
          <a
            href="https://github.com/fms-mn"
            target="_blank"
            rel="noreferrer"
            className="link-underline"
          >
            View GitHub <ArrowUpRight size={14} strokeWidth={1.75} />
          </a>
        </div>

        {featured && <ProjectCard project={featured} onSelect={openProject} />}

        <div className="grid gap-7 md:grid-cols-2 lg:gap-10">
          {rest.map((project) => (
            <ProjectCard key={project.title} project={project} onSelect={openProject} />
          ))}
        </div>

        <p className="mt-8 flex items-center gap-2.5 text-[0.82rem] text-subtle">
          <ShieldCheck size={15} strokeWidth={1.6} className="shrink-0" aria-hidden="true" />
          Internal system screenshots (02–05) have company and employee details redacted. Select any project to inspect it at full width.
        </p>
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-black/70 p-4 sm:p-6"
          onMouseDown={(event) => event.target === event.currentTarget && closeModal()}
          role="presentation"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="modal-panel relative my-auto grid w-full max-w-[1040px] overflow-hidden border border-line-strong bg-card lg:grid-cols-[1.35fr_0.75fr]"
          >
            <button
              ref={closeRef}
              type="button"
              onClick={closeModal}
              aria-label="Close project details"
              className="absolute right-4 top-4 z-10 grid size-10 place-items-center border border-line bg-card text-ink transition-[border-color] duration-200 hover:border-ink"
            >
              <X size={18} strokeWidth={1.75} />
            </button>

            <div className="flex items-center justify-center border-b border-line bg-surface p-5 sm:p-7 lg:border-b-0 lg:border-r">
              <img
                src={`${import.meta.env.BASE_URL}${selected.image}`}
                alt={`${selected.title} preview`}
                width={selected.width}
                height={selected.height}
                className="max-h-[540px] w-full border border-line bg-white object-contain"
              />
            </div>

            <div className="flex flex-col p-6 sm:p-8 lg:pt-14">
              <p className="font-mono text-[0.72rem] uppercase tracking-[0.12em] text-accent">
                {selected.number} — {selected.type}
              </p>
              <h3
                id="project-modal-title"
                className="mt-3 font-serif text-[2rem] font-medium leading-[1.12] tracking-[-0.02em] text-ink"
              >
                {selected.title}
              </h3>
              <p className="mt-4 text-[0.92rem] leading-[1.7] text-muted">{selected.description}</p>

              <div className="mt-7 border-t border-line pt-5">
                <p className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-subtle">
                  Key features
                </p>
                <ul className="mt-3.5 space-y-2.5 text-[0.88rem] text-ink">
                  {selected.highlights.map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <span className="text-accent" aria-hidden="true">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {selected.liveUrl ? (
                <div className="mt-7 pt-2">
                  <a href={selected.liveUrl} target="_blank" rel="noreferrer" className="btn-solid">
                    Visit live site <ArrowUpRight size={15} strokeWidth={1.75} />
                  </a>
                </div>
              ) : (
                <p className="mt-auto pt-6 text-[0.78rem] text-subtle">
                  Confidential company and employee details are intentionally obscured.
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
