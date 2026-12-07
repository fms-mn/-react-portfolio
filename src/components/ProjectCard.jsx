import { ArrowUpRight } from 'lucide-react'

export default function ProjectCard({ project, onSelect }) {
  const imageSrc = `${import.meta.env.BASE_URL}${project.image}`

  if (project.featured) {
    return (
      <article className="group mb-7 grid border border-line bg-card transition-[border-color] duration-200 hover:border-line-strong lg:mb-10 lg:grid-cols-[1.2fr_0.8fr]">
        <button
          type="button"
          onClick={() => onSelect(project)}
          aria-label={`Inspect ${project.title}`}
          className="flex items-center border-b border-line bg-surface p-4 text-left lg:border-b-0 lg:border-r lg:p-5"
        >
          <div className="aspect-[16/10] w-full overflow-hidden border border-line bg-[#0b1220]">
            <img
              src={imageSrc}
              alt={`${project.title} homepage`}
              width={project.width}
              height={project.height}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.025]"
            />
          </div>
        </button>

        <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-9">
          <div className="flex items-center justify-between gap-4 font-mono text-[0.72rem] uppercase tracking-[0.08em]">
            <span className="text-subtle">
              {project.number} — {project.type}
            </span>
            {project.domain && <span className="text-accent">{project.domain}</span>}
          </div>

          <h3 className="mt-3 font-serif text-[1.65rem] font-medium leading-[1.18] tracking-[-0.02em] text-ink">
            {project.title}
          </h3>

          <p className="mt-2.5 text-[0.9rem] leading-[1.66] text-muted">{project.description}</p>

          <p className="mt-5 border-t border-line pt-4 text-[0.78rem] text-subtle">
            {project.highlights.join(' · ')}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn-solid">
                Visit live site <ArrowUpRight size={15} strokeWidth={1.75} />
              </a>
            )}
            <button type="button" onClick={() => onSelect(project)} className="btn-ghost">
              Inspect details <ArrowUpRight size={14} strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </article>
    )
  }

  return (
    <button
      type="button"
      onClick={() => onSelect(project)}
      aria-label={`View details for ${project.title}`}
      className="group flex flex-col border border-line bg-card text-left transition-[transform,border-color] duration-200 ease-out hover:-translate-y-0.5 hover:border-line-strong"
    >
      <div className="w-full overflow-hidden border-b border-line bg-surface p-4">
        <div className="aspect-video w-full overflow-hidden border border-line bg-white">
          <img
            src={imageSrc}
            alt={`${project.title} interface`}
            width={project.width}
            height={project.height}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-contain object-center transition-transform duration-500 ease-out group-hover:scale-[1.028]"
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex items-center justify-between gap-4 font-mono text-[0.72rem] uppercase tracking-[0.08em] text-subtle">
          <span>
            {project.number} — {project.type}
          </span>
          <span className="inline-flex items-center gap-1 text-accent opacity-75 transition-[opacity,transform] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100">
            Inspect <ArrowUpRight size={13} strokeWidth={1.75} />
          </span>
        </div>

        <h3 className="mt-3 font-serif text-[1.6rem] font-medium leading-[1.18] tracking-[-0.02em] text-ink">
          {project.title}
        </h3>

        <p className="mt-2 text-[0.9rem] leading-[1.65] text-muted">{project.description}</p>

        <p className="mt-auto border-t border-line pt-4 text-[0.78rem] text-subtle [margin-top:1.15rem]">
          {project.highlights.join(' · ')}
        </p>
      </div>
    </button>
  )
}
