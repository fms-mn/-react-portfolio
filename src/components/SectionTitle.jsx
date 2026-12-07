import { Reveal } from './Motion'

export default function SectionTitle({ title, description, className = '' }) {
  return (
    <Reveal className={className}>
      <h2 className="section-heading">{title}</h2>
      {description && (
        <p className="mt-4 max-w-[30rem] text-[0.98rem] leading-[1.72] text-muted">
          {description}
        </p>
      )}
    </Reveal>
  )
}
