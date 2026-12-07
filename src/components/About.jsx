import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Clock, LayoutList, Monitor } from 'lucide-react'
import SectionTitle from './SectionTitle'
import { EDITORIAL_EASE, Reveal, VIEWPORT_ONCE } from './Motion'

const capabilities = [
  {
    icon: Monitor,
    title: 'Web Applications',
    description:
      'Role-based internal portals for employee records, payroll registers, leave routing, and structured review cycles.',
    tools: ['React', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    icon: Clock,
    title: 'Desktop Tools',
    description:
      'Focused desktop utilities for shift monitoring, lunch allowances, idle tracking, and overtime requests.',
    tools: ['Electron', 'Session State', 'Windows'],
  },
  {
    icon: LayoutList,
    title: 'Interface & Workflow',
    description:
      'Structured tables, form validation, and consistent component layouts carried cleanly from Figma to code.',
    tools: ['Tailwind CSS', 'Figma', 'Git', 'VS Code'],
  },
]

const facts = [
  { label: 'Focus', value: 'Production sites & internal business tools' },
  { label: 'Core Stack', value: 'React, Electron, Tailwind CSS' },
  { label: 'Education', value: 'Computer Science — Batangas, PH' },
]

export default function About() {
  const [hovered, setHovered] = useState(null)
  const prefersReduced = useReducedMotion()

  return (
    <section id="about" className="border-b border-line bg-surface">
      <div className="wrap section-pad">
        <div className="grid items-start gap-14 lg:grid-cols-[0.88fr_1.12fr] lg:gap-20">
          <div className="lg:sticky lg:top-28">
            <SectionTitle title="Workplace software built for everyday operations." />

            <Reveal delay={0.08} className="mt-7 space-y-4 text-[0.98rem] leading-[1.78] text-muted">
              <p>
                I study computer science in Batangas and build production websites and internal tools with React, Electron, and Tailwind CSS.
              </p>
              <p>
                Most of my projects replace manual spreadsheets and fragmented forms with single-purpose workspaces—covering payroll runs, daily attendance tracking, leave approvals, and employee evaluations.
              </p>
            </Reveal>

            <Reveal delay={0.14}>
              <dl className="mt-9 border-t border-line-strong/70">
                {facts.map(({ label, value }) => (
                  <div
                    key={label}
                    className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-line py-3.5 text-[0.88rem]"
                  >
                    <dt className="text-[0.78rem] font-medium uppercase tracking-[0.08em] text-subtle">
                      {label}
                    </dt>
                    <dd className="font-medium text-ink">{value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          <div
            className="border-t border-line-strong"
            onMouseLeave={() => setHovered(null)}
          >
            {capabilities.map(({ icon: Icon, title, description, tools }, index) => {
              const isActive = hovered === title
              return (
                <motion.article
                  key={title}
                  onMouseEnter={() => setHovered(title)}
                  initial={prefersReduced ? false : { opacity: 0.92, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{
                    duration: prefersReduced ? 0 : 0.46,
                    delay: prefersReduced ? 0 : index * 0.06,
                    ease: EDITORIAL_EASE,
                  }}
                  className="relative border-b border-line-strong px-4 py-8 transition-colors duration-200 sm:px-6 sm:py-9"
                >
                  {isActive && (
                    <motion.div
                      layoutId="capability-hover-bg"
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-[8px] bg-card shadow-[var(--shadow-soft)]"
                      transition={
                        prefersReduced
                          ? { duration: 0.12 }
                          : { type: 'spring', stiffness: 360, damping: 34 }
                      }
                    />
                  )}

                  <div className="relative z-10 grid gap-5 sm:grid-cols-[44px_1fr] sm:gap-6">
                    <div
                      className={`grid size-11 shrink-0 place-items-center rounded-[8px] border transition-colors duration-200 ${
                        isActive
                          ? 'border-accent/30 bg-accent-tint text-accent'
                          : 'border-line-strong/80 bg-paper text-accent'
                      }`}
                    >
                      <Icon size={20} strokeWidth={1.6} aria-hidden="true" />
                    </div>

                    <div>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-serif text-[1.58rem] font-medium leading-[1.18] tracking-[-0.018em] text-ink">
                          {title}
                        </h3>
                        <span className="font-mono text-[0.72rem] tabular-nums-meta text-subtle">
                          0{index + 1}
                        </span>
                      </div>

                      <p className="mt-3 max-w-[34rem] text-[0.93rem] leading-[1.7] text-muted">
                        {description}
                      </p>

                      <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${title} technologies`}>
                        {tools.map((tool) => (
                          <li
                            key={tool}
                            className="rounded-[5px] border border-line bg-paper px-2.5 py-1 text-[0.75rem] font-medium text-muted transition-colors duration-200"
                          >
                            {tool}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
