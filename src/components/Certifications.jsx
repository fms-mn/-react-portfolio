import { ArrowUpRight } from 'lucide-react'
import SectionTitle from './SectionTitle'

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
  return (
    <section id="certifications" className="cv-section border-b border-line bg-surface">
      <div className="wrap section-pad">
        <div className="grid items-start gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
          <div className="lg:sticky lg:top-24">
            <SectionTitle
              eyebrow="03 / Credentials"
              title="Verified coursework"
              description="Four completed certifications across Coursera, Cisco Networking Academy, and University of Helsinki covering AI workflows, prompt design, and cybersecurity fundamentals."
            />
          </div>

          <div className="border-t border-line-strong">
            {certifications.map(({ title, issuer, platform, date, credentialId, credentialUrl, pdfUrl, number }) => (
              <article key={credentialId} className="border-b border-line-strong py-8">
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <span className="font-mono text-[0.74rem] uppercase tracking-[0.08em] text-accent">
                    {number} — {platform}
                  </span>
                  <span className="font-mono text-[0.74rem] text-subtle">{date}</span>
                </div>

                <h3 className="mt-2.5 font-serif text-[1.55rem] font-medium leading-[1.25] tracking-[-0.015em] text-ink">
                  {title}
                </h3>

                <dl className="mt-5 grid gap-4 sm:grid-cols-3">
                  <div>
                    <dt className="font-mono text-[0.68rem] uppercase tracking-[0.1em] text-subtle">Issuer</dt>
                    <dd className="mt-1 text-[0.88rem] font-medium text-ink">{issuer}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[0.68rem] uppercase tracking-[0.1em] text-subtle">Platform</dt>
                    <dd className="mt-1 text-[0.88rem] font-medium text-ink">{platform}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[0.68rem] uppercase tracking-[0.1em] text-subtle">Credential ID</dt>
                    <dd className="mt-1 break-all font-mono text-[0.78rem] font-medium text-ink">{credentialId}</dd>
                  </div>
                </dl>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={`${import.meta.env.BASE_URL}${pdfUrl}`}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-ghost"
                  >
                    Open Certificate <ArrowUpRight size={14} strokeWidth={1.75} />
                  </a>
                  {credentialUrl && (
                    <a
                      href={credentialUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-ghost"
                    >
                      Verify online <ArrowUpRight size={14} strokeWidth={1.75} />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
