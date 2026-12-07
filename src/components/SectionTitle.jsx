export default function SectionTitle({ eyebrow, title, description }) {
  return (
    <div>
      {eyebrow && <p className="eyebrow-rule mb-5">{eyebrow}</p>}
      <h2 className="section-heading">{title}</h2>
      {description && <p className="mt-4 max-w-[26rem] text-[0.96rem] leading-[1.72] text-muted">{description}</p>}
    </div>
  )
}
