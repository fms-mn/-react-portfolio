import { Clock, LayoutList, Monitor } from 'lucide-react'
import SectionTitle from './SectionTitle'

const capabilities = [
  {
    icon: Monitor,
    title: 'Web Applications',
    description:
      'Role-based internal portals for employee records, payroll registers, leave routing, and structured review cycles.',
    tools: 'React · JavaScript · HTML · CSS',
  },
  {
    icon: Clock,
    title: 'Desktop Tools',
    description:
      'Focused desktop utilities for shift monitoring, lunch allowances, idle tracking, and overtime requests.',
    tools: 'Electron · Session State · Windows',
  },
  {
    icon: LayoutList,
    title: 'Interface & Workflow',
    description:
      'Structured tables, form validation, and consistent component layouts carried cleanly from Figma to code.',
    tools: 'Tailwind CSS · Figma · Git · VS Code',
  },
]

export default function About() {
  return (
    <section id="about" className="cv-section border-b border-line bg-surface">
      <div className="wrap section-pad">
        <div className="grid items-end gap-10 border-b border-line pb-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20 lg:pb-16">
          <SectionTitle
            eyebrow="01 / About"
            title="Workplace software built for everyday operations."
          />

          <div className="space-y-4 text-[0.98rem] leading-[1.78] text-muted">
            <p>
              I study computer science in Batangas and build production websites and internal tools with React, Electron, and Tailwind CSS.
            </p>
            <p>
              Most of my projects replace manual spreadsheets and fragmented forms with single-purpose workspaces—covering payroll runs, daily attendance tracking, leave approvals, and employee evaluations.
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-10 md:grid-cols-3 lg:mt-14">
          {capabilities.map(({ icon: Icon, title, description, tools }) => (
            <article key={title} className="border-t border-line-strong pt-6">
              <Icon size={21} strokeWidth={1.5} className="mb-5 text-accent" aria-hidden="true" />
              <h3 className="font-serif text-[1.45rem] font-medium tracking-[-0.015em] text-ink">{title}</h3>
              <p className="mt-2.5 text-[0.9rem] leading-[1.68] text-muted">{description}</p>
              <p className="mt-5 font-mono text-[0.74rem] text-subtle">{tools}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
