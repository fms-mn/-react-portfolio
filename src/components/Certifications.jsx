import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Check, Copy } from 'lucide-react'
import SectionTitle from './SectionTitle'
import { EDITORIAL_EASE, VIEWPORT_ONCE } from './Motion'

const certifications = [
  {
    title: 'Mastering Claude Code: From Setup to Real Projects',
    issuer: 'SkillsBooster Academy',
    platform: 'Coursera',
    date: 'July 15, 2026',
    credentialId: '9BPF9CH411O9',
    credentialUrl: 'https://coursera.org/verify/9BPF9CH411O9',
    pdfUrl: 'certificates/mastering-claude-code.pdf',
    number: '01',
  },
  {
    title: 'Generative AI: Prompt Engineering Basics',
    issuer: 'IBM',
    platform: 'Coursera',
    date: 'July 18, 2026',
    credentialId: 'AQPN4PX2E0TN',
    credentialUrl: 'https://coursera.org/verify/AQPN4PX2E0TN',
    pdfUrl: 'certificates/generative-ai-prompt-engineering.pdf',
    number: '02',
  },
  {
    title: 'Introduction to Cybersecurity',
    issuer: 'Cisco Networking Academy',
    platform: 'Cisco Networking Academy',
    date: 'August 25, 2026',
    credentialId: '564c1846-859a-4d24-b7fb-0426ca67cbf5',
    pdfUrl: 'certificates/introduction-to-cybersecurity.pdf',
    number: '03',
  },
  {
    title: 'Elements of AI',
    issuer: 'University of Helsinki & MinnaLearn',
    platform: 'MinnaLearn',
    date: 'October 10, 2026',
    credentialId: 'yg4ythx1oud',
    credentialUrl: 'https://certificates.mooc.fi/validate/yg4ythx1oud',
    pdfUrl: 'certificates/elements-of-ai.webp',
    number: '04',
  },
]

export default function Certifications() {
  const [hoveredId, setHoveredId] = useState(null)
  const [copiedId, setCopiedId] = useState(null)
  const prefersReduced = useReducedMotion()

  const copyId = async (id) => {
    try {
      await navigator.clipboard.writeText(id)
      setCopiedId(id)
      window.setTimeout(() => {
        setCopiedId((current) => (current === id ? null : current))
      }, 1800)
    } catch {
      // Clipboard unavailable in insecure contexts
    }
  }

  return (
    <section id="certifications" className="border-b border-line bg-surface">
      <div className="wrap section-pad">
        <div className="grid items-start gap-12 lg:grid-cols-[0.74fr_1.26fr] lg:gap-20">
          <div className="lg:sticky lg:top-28">
            <SectionTitle
              title="Verified coursework"
              description="Four completed certifications across Coursera, Cisco Networking Academy, and University of Helsinki covering AI workflows, prompt design, and cybersecurity fundamentals."
            />
          </div>

          <div
            className="border-t border-line-strong"
            onMouseLeave={() => setHoveredId(null)}
          >
            {certifications.map(
              (
                { title, issuer, platform, date, credentialId, credentialUrl, pdfUrl, number },
                index,
              ) => {
                const isHovered = hoveredId === credentialId
                const isCopied = copiedId === credentialId

                return (
                  <motion.article
                    key={credentialId}
                    onMouseEnter={() => setHoveredId(credentialId)}
                    initial={prefersReduced ? false : { opacity: 0.92, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={VIEWPORT_ONCE}
                    transition={{
                      duration: prefersReduced ? 0 : 0.46,
                      delay: prefersReduced ? 0 : index * 0.05,
                      ease: EDITORIAL_EASE,
                    }}
                    className="relative border-b border-line-strong px-4 py-8 sm:px-6"
                  >
                    {isHovered && (
                      <motion.div
                        layoutId="cert-hover-bg"
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 rounded-[8px] bg-card shadow-[var(--shadow-soft)]"
                        transition={
                          prefersReduced
                            ? { duration: 0.12 }
                            : { type: 'spring', stiffness: 360, damping: 34 }
                        }
                      />
                    )}

                    <div className="relative z-10">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                        <span className="font-mono text-[0.74rem] uppercase tracking-[0.08em] tabular-nums-meta text-accent">
                          {number} · {platform}
                        </span>
                        <span className="font-mono text-[0.74rem] tabular-nums-meta text-subtle">
                          {date}
                        </span>
                      </div>

                      <h3 className="mt-2.5 font-serif text-[1.58rem] font-medium leading-[1.24] tracking-[-0.015em] text-ink">
                        {title}
                      </h3>

                      <dl className="mt-5 grid gap-4 sm:grid-cols-3">
                        <div>
                          <dt className="font-mono text-[0.68rem] uppercase tracking-[0.1em] text-subtle">
                            Issuer
                          </dt>
                          <dd className="mt-1 text-[0.88rem] font-medium text-ink">{issuer}</dd>
                        </div>
                        <div>
                          <dt className="font-mono text-[0.68rem] uppercase tracking-[0.1em] text-subtle">
                            Platform
                          </dt>
                          <dd className="mt-1 text-[0.88rem] font-medium text-ink">{platform}</dd>
                        </div>
                        <div>
                          <dt className="font-mono text-[0.68rem] uppercase tracking-[0.1em] text-subtle">
                            Credential ID
                          </dt>
                          <dd className="mt-1 flex items-center gap-2">
                            <span className="break-all font-mono text-[0.78rem] font-medium text-ink">
                              {credentialId}
                            </span>
                            <button
                              type="button"
                              onClick={() => copyId(credentialId)}
                              aria-label={`Copy credential ID for ${title}`}
                              title={isCopied ? 'Copied' : 'Copy ID'}
                              className="inline-flex size-7 shrink-0 items-center justify-center rounded-[5px] border border-line bg-paper text-subtle transition-[border-color,color] duration-200 hover:border-accent hover:text-accent"
                            >
                              {isCopied ? (
                                <Check size={13} strokeWidth={2} className="text-accent" />
                              ) : (
                                <Copy size={12} strokeWidth={1.75} />
                              )}
                            </button>
                          </dd>
                        </div>
                      </dl>

                      <div className="mt-6 flex flex-wrap gap-3">
                        <a
                          href={`${import.meta.env.BASE_URL}${pdfUrl}`}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-ghost group"
                        >
                          <span>Open Certificate</span>
                          <ArrowUpRight
                            size={14}
                            strokeWidth={1.75}
                            className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          />
                        </a>
                        {credentialUrl && (
                          <a
                            href={credentialUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="btn-ghost group"
                          >
                            <span>Verify online</span>
                            <ArrowUpRight
                              size={14}
                              strokeWidth={1.75}
                              className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            />
                          </a>
                        )}
                      </div>
                    </div>
                  </motion.article>
                )
              },
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
