import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Maximize2 } from 'lucide-react'
import { EDITORIAL_EASE, VIEWPORT_ONCE } from './Motion'

export default function ProjectCard({ project, onSelect, index = 0 }) {
  const imageSrc = `${import.meta.env.BASE_URL}${project.image}`
  const prefersReduced = useReducedMotion()

  if (project.featured) {
    return (
      <motion.article
        layout={!prefersReduced}
        initial={prefersReduced ? false : { opacity: 0.94, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.48, ease: EDITORIAL_EASE }}
        className="editorial-card editorial-card-hover group mb-8 grid overflow-hidden rounded-[12px] ring-1 ring-line/80 lg:mb-10 lg:grid-cols-[1.24fr_0.76fr]"
      >
        <button
          type="button"
          onClick={() => onSelect(project)}
          aria-label={`Inspect ${project.title}`}
          className="relative flex items-center bg-surface/90 p-5 text-left transition-colors duration-300 group-hover:bg-surface sm:p-6 lg:p-7"
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[8px] bg-[#0b1220] shadow-[0_12px_30px_-14px_rgba(10,16,28,0.45)] ring-1 ring-black/10">
            <img
              src={imageSrc}
              alt={`${project.title} homepage`}
              width={project.width}
              height={project.height}
              loading="eager"
              decoding="async"
              className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-[6px] bg-black/72 px-2.5 py-1.5 text-[0.72rem] font-medium text-white opacity-0 backdrop-blur-sm transition-[opacity,transform] duration-300 group-hover:translate-y-0 group-hover:opacity-100"
            >
              <Maximize2 size={12} strokeWidth={1.8} />
              Inspect
            </span>
          </div>
        </button>

        <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
          <div className="flex flex-wrap items-center justify-between gap-3 text-[0.76rem] font-medium">
            <span className="font-mono uppercase tracking-[0.08em] tabular-nums-meta text-subtle">
              {project.number} · {project.type}
            </span>
            {project.domain && (
              <span className="rounded-[5px] bg-accent-tint px-2.5 py-0.5 font-mono text-[0.72rem] text-accent">
                {project.domain}
              </span>
            )}
          </div>

          <h3 className="mt-4 font-serif text-[1.78rem] font-medium leading-[1.15] tracking-[-0.02em] text-ink">
            {project.title}
          </h3>

          <p className="mt-3 text-[0.93rem] leading-[1.7] text-muted">{project.description}</p>

          <ul className="mt-6 flex flex-wrap gap-2 border-t border-line pt-5">
            {project.highlights.map((item) => (
              <li
                key={item}
                className="rounded-[5px] bg-surface px-2.5 py-1 text-[0.76rem] font-medium text-muted"
              >
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-solid group/btn"
              >
                <span>Visit live site</span>
                <ArrowUpRight
                  size={15}
                  strokeWidth={1.75}
                  className="transition-transform duration-200 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5"
                />
              </a>
            )}
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="btn-ghost"
            >
              Inspect details
            </button>
          </div>
        </div>
      </motion.article>
    )
  }

  return (
    <motion.div
      layout={!prefersReduced}
      initial={prefersReduced ? false : { opacity: 0.94, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{
        duration: 0.46,
        delay: prefersReduced ? 0 : (index % 2) * 0.06,
        ease: EDITORIAL_EASE,
      }}
      className="h-full"
    >
      <button
        type="button"
        onClick={() => onSelect(project)}
        aria-label={`View details for ${project.title}`}
        className="group relative flex h-full w-full flex-col text-left focus-visible:outline-none"
      >
        {/* Inner card moves subtly on hover while outer button target stays stationary */}
        <div className="editorial-card editorial-card-hover flex h-full w-full flex-col overflow-hidden rounded-[12px] ring-1 ring-line/80 transition-transform duration-300 ease-out group-hover:-translate-y-1 group-focus-visible:ring-2 group-focus-visible:ring-accent">
          <div className="relative w-full bg-surface/90 p-4 sm:p-5">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[8px] bg-white shadow-[0_8px_22px_-12px_rgba(18,21,24,0.22)] ring-1 ring-black/[0.06]">
              <img
                src={imageSrc}
                alt={`${project.title} interface`}
                width={project.width}
                height={project.height}
                loading="eager"
                decoding="async"
                className="h-full w-full object-contain object-center p-1 transition-transform duration-700 ease-out group-hover:scale-[1.035]"
              />
            </div>
          </div>

          <div className="flex flex-1 flex-col p-6 sm:p-7">
            <div className="flex items-center justify-between gap-4 font-mono text-[0.72rem] uppercase tracking-[0.08em] tabular-nums-meta text-subtle">
              <span>
                {project.number} · {project.type}
              </span>
              <span className="inline-flex items-center gap-1 font-sans text-[0.76rem] font-semibold normal-case tracking-normal text-accent transition-transform duration-200 group-hover:translate-x-0.5">
                Inspect
                <ArrowUpRight
                  size={14}
                  strokeWidth={1.8}
                  className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </span>
            </div>

            <h3 className="mt-3 font-serif text-[1.6rem] font-medium leading-[1.18] tracking-[-0.02em] text-ink transition-colors duration-200 group-hover:text-accent">
              {project.title}
            </h3>

            <p className="mt-2.5 text-[0.91rem] leading-[1.68] text-muted">{project.description}</p>

            <ul className="mt-auto flex flex-wrap gap-1.5 border-t border-line pt-4 [margin-top:1.35rem]">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="rounded-[5px] bg-surface px-2.5 py-1 text-[0.74rem] font-medium text-muted"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </button>
    </motion.div>
  )
}
