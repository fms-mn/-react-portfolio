import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import ProfilePortrait from './ProfilePortrait'
import { EDITORIAL_EASE, MaskedLine } from './Motion'

const links = [
  { href: 'https://github.com/fms-mn', label: 'GitHub', external: true },
  { href: 'https://www.linkedin.com/in/benedict-tanghal-04b286423/', label: 'LinkedIn', external: true },
  { href: 'mailto:bdektanghal@gmail.com', label: 'bdektanghal@gmail.com', external: false },
]

export default function Hero() {
  const prefersReduced = useReducedMotion()

  return (
    <section id="top" className="hero-ambient relative border-b border-line bg-paper">
      <div className="wrap grid min-h-[calc(100svh-75px)] items-center gap-14 py-14 lg:grid-cols-[1.12fr_0.88fr] lg:gap-20 lg:py-20">
        <div className="min-w-0">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
            className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[0.8rem] font-medium tracking-[0.01em] text-muted"
          >
            <span className="inline-flex items-center gap-2">
              <span className="live-dot size-[7px] shrink-0 rounded-full" aria-hidden="true" />
              <span>Batangas, Philippines</span>
            </span>
            <span className="hidden text-line-strong sm:inline" aria-hidden="true">/</span>
            <span className="text-ink">Open to internships &amp; junior roles</span>
          </motion.div>

          <motion.p
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: EDITORIAL_EASE }}
            className="mt-8 text-[0.98rem] font-medium text-muted"
          >
            Hello, I&apos;m
          </motion.p>

          <h1 className="mt-2 font-serif text-[clamp(3.35rem,6.3vw,5.65rem)] font-medium leading-[0.97] tracking-[-0.032em] text-ink">
            <MaskedLine delay={0.1}>Benedict</MaskedLine>
            <MaskedLine delay={0.18} className="pb-1">
              <span className="italic font-normal text-accent">Tanghal</span>
            </MaskedLine>
          </h1>

          <motion.p
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.26, ease: EDITORIAL_EASE }}
            className="mt-7 max-w-[34rem] text-[1.05rem] leading-[1.72] text-muted"
          >
            Computer science student and software developer building production websites and internal web and desktop applications for payroll, attendance, leave, and performance workflows.
          </motion.p>

          <motion.div
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.34, ease: EDITORIAL_EASE }}
            className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4"
          >
            <a href="#projects" className="btn-solid group">
              <span>View selected work</span>
              <ArrowRight
                size={16}
                strokeWidth={1.75}
                className="transition-transform duration-200 ease-out group-hover:translate-x-1"
              />
            </a>
            <a href="#contact" className="link-underline">
              Send a message
            </a>
          </motion.div>

          <motion.div
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.42, ease: EDITORIAL_EASE }}
            className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-line pt-6 text-[0.84rem] text-muted"
          >
            {links.map(({ href, label, external }) => (
              <a
                key={label}
                href={href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noreferrer' : undefined}
                className="group inline-flex items-center gap-1 transition-colors duration-200 hover:text-accent"
              >
                <span>{label}</span>
                {external && (
                  <ArrowUpRight
                    size={14}
                    strokeWidth={1.75}
                    className="transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                )}
              </a>
            ))}
          </motion.div>
        </div>

        <div className="order-first lg:order-last">
          <ProfilePortrait />
        </div>
      </div>
    </section>
  )
}
