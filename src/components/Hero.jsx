import { ArrowRight, ArrowUpRight } from 'lucide-react'
import ProfilePortrait from './ProfilePortrait'

const links = [
  { href: 'https://github.com/fms-mn', label: 'GitHub', external: true },
  { href: 'https://www.linkedin.com/in/benedict-tanghal-04b286423/', label: 'LinkedIn', external: true },
  { href: 'mailto:bdektanghal@gmail.com', label: 'bdektanghal@gmail.com', external: false },
]

export default function Hero() {
  return (
    <section id="top" className="border-b border-line bg-paper">
      <div className="wrap grid min-h-[calc(100svh-75px)] items-center gap-12 py-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20 lg:py-16">
        <div className="min-w-0">
          <p className="enter inline-flex items-center gap-2.5 font-mono text-[0.74rem] tracking-[0.03em] text-muted">
            <span className="size-[7px] shrink-0 rounded-full bg-[#1f7a54]" aria-hidden="true" />
            Batangas, Philippines — Open to internships &amp; junior roles
          </p>

          <p className="enter enter-delay-1 mt-7 text-[0.95rem] font-medium text-muted">Hello, I&apos;m</p>

          <h1 className="enter enter-delay-1 mt-2 font-serif text-[clamp(3.2rem,6vw,5.4rem)] font-medium leading-[0.98] tracking-[-0.035em] text-ink">
            Benedict
            <span className="block italic font-normal text-accent">Tanghal</span>
          </h1>

          <p className="enter enter-delay-2 mt-7 max-w-[33rem] text-[1.03rem] leading-[1.7] text-muted">
            Computer science student and software developer building production websites and internal web and desktop applications for payroll, attendance, leave, and performance workflows.
          </p>

          <div className="enter enter-delay-3 mt-9 flex flex-wrap items-center gap-7">
            <a href="#projects" className="btn-solid">
              View selected work <ArrowRight size={16} strokeWidth={1.75} />
            </a>
            <a href="#contact" className="link-underline">
              Send a message
            </a>
          </div>

          <div className="enter enter-delay-4 mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-line pt-6 text-[0.82rem] text-muted">
            {links.map(({ href, label, external }) => (
              <a
                key={label}
                href={href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noreferrer' : undefined}
                className="inline-flex items-center gap-1 transition-colors duration-200 hover:text-accent"
              >
                {label}
                {external && <ArrowUpRight size={14} strokeWidth={1.75} />}
              </a>
            ))}
          </div>
        </div>

        <div className="enter enter-delay-2 order-first lg:order-last">
          <ProfilePortrait />
        </div>
      </div>
    </section>
  )
}
