import { useState } from 'react'
import { ArrowRight, ArrowUpRight, Loader2 } from 'lucide-react'
import SectionTitle from './SectionTitle'

const FORMSPREE_ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT || ''
const CONTACT_EMAIL = 'bdektanghal@gmail.com'
const initial = { name: '', email: '', subject: '', message: '' }

function Field({ id, label, error, children }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="font-mono text-[0.7rem] uppercase tracking-[0.1em] text-muted">
        {label}
      </label>
      {children}
      {error && (
        <p className="text-xs font-medium text-red-600 dark:text-red-400" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

export default function Contact() {
  const [form, setForm] = useState(initial)
  const [status, setStatus] = useState('idle')
  const [errors, setErrors] = useState({})

  const update = ({ target }) => {
    setForm((current) => ({ ...current, [target.name]: target.value }))
    if (errors[target.name]) setErrors((current) => ({ ...current, [target.name]: '' }))
    if (status !== 'idle') setStatus('idle')
  }

  const submit = async (event) => {
    event.preventDefault()
    const next = {}
    if (!form.name.trim()) next.name = 'Write your name.'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Enter a valid email address.'
    if (!form.subject.trim()) next.subject = 'Add a short subject.'
    if (form.message.trim().length < 10) next.message = 'Write at least 10 characters.'
    setErrors(next)
    if (Object.keys(next).length) return

    if (!FORMSPREE_ENDPOINT) {
      setForm(initial)
      setErrors({})
      setStatus('success')
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(`From: ${form.name} <${form.email}>\n\n${form.message}`)}`
      return
    }

    setStatus('sending')
    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!response.ok) throw new Error('Request failed')
      setForm(initial)
      setErrors({})
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  const inputClass =
    'w-full rounded-[2px] border border-line-strong bg-paper px-3.5 py-3 text-[0.92rem] text-ink placeholder:text-subtle outline-none transition-[border-color,background-color] duration-200 focus:border-accent focus:bg-card'

  return (
    <section id="contact" className="cv-section bg-paper">
      <div className="wrap section-pad">
        <div className="grid items-start gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
          <div>
            <SectionTitle
              eyebrow="04 / Contact"
              title="Start a conversation"
              description="Available for software development internships, junior developer roles, and internal tool collaborations."
            />

            <dl className="mt-10 border-t border-line">
              <div className="flex items-baseline justify-between gap-4 border-b border-line py-4 text-[0.9rem]">
                <dt className="font-mono text-[0.72rem] uppercase tracking-[0.1em] text-subtle">Email</dt>
                <dd className="font-medium text-ink">
                  <a href={`mailto:${CONTACT_EMAIL}`} className="transition-colors hover:text-accent">
                    {CONTACT_EMAIL}
                  </a>
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 border-b border-line py-4 text-[0.9rem]">
                <dt className="font-mono text-[0.72rem] uppercase tracking-[0.1em] text-subtle">Location</dt>
                <dd className="font-medium text-ink">Batangas, Philippines</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 border-b border-line py-4 text-[0.9rem]">
                <dt className="font-mono text-[0.72rem] uppercase tracking-[0.1em] text-subtle">Profiles</dt>
                <dd className="flex items-center gap-3 font-medium text-ink">
                  <a
                    href="https://github.com/fms-mn"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-0.5 transition-colors hover:text-accent"
                  >
                    GitHub <ArrowUpRight size={13} strokeWidth={1.75} />
                  </a>
                  <span className="text-subtle" aria-hidden="true">·</span>
                  <a
                    href="https://www.linkedin.com/in/benedict-tanghal-04b286423/"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-0.5 transition-colors hover:text-accent"
                  >
                    LinkedIn <ArrowUpRight size={13} strokeWidth={1.75} />
                  </a>
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 border-b border-line py-4 text-[0.9rem]">
                <dt className="font-mono text-[0.72rem] uppercase tracking-[0.1em] text-subtle">Response</dt>
                <dd className="font-medium text-ink">Within 1–2 days</dd>
              </div>
            </dl>
          </div>

          <form
            onSubmit={submit}
            noValidate
            aria-label="Contact form"
            className="border border-line bg-card p-6 sm:p-9 lg:p-10"
          >
            <div className="mb-7 border-b border-line pb-6">
              <h3 className="font-serif text-[1.65rem] font-medium text-ink">Send a message</h3>
              <p className="mt-1 text-[0.84rem] text-subtle">All fields are required.</p>
            </div>

            <div className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="contact-name" label="Name" error={errors.name}>
                  <input
                    id="contact-name"
                    className={inputClass}
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={update}
                    placeholder="Your full name"
                    autoComplete="name"
                    aria-invalid={!!errors.name}
                  />
                </Field>
                <Field id="contact-email" label="Email" error={errors.email}>
                  <input
                    id="contact-email"
                    className={inputClass}
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={update}
                    placeholder="you@company.com"
                    autoComplete="email"
                    aria-invalid={!!errors.email}
                  />
                </Field>
              </div>

              <Field id="contact-subject" label="Subject" error={errors.subject}>
                <input
                  id="contact-subject"
                  className={inputClass}
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={update}
                  placeholder="Internship, role, or project scope"
                  aria-invalid={!!errors.subject}
                />
              </Field>

              <Field id="contact-message" label="Message" error={errors.message}>
                <textarea
                  id="contact-message"
                  className={`${inputClass} min-h-[132px] resize-y`}
                  name="message"
                  value={form.message}
                  onChange={update}
                  placeholder="Share a few details about what you're working on."
                  aria-invalid={!!errors.message}
                />
              </Field>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
              <button type="submit" className="btn-solid disabled:opacity-60" disabled={status === 'sending'}>
                {status === 'sending' ? (
                  <>
                    <Loader2 size={15} className="animate-spin" /> Sending…
                  </>
                ) : (
                  <>
                    Send message <ArrowRight size={15} strokeWidth={1.75} />
                  </>
                )}
              </button>
              <p className="text-[0.8rem] text-subtle">Replies go directly to your inbox.</p>
            </div>

            {(status === 'success' || status === 'error') && (
              <p
                aria-live="polite"
                className={`mt-5 border-l-2 px-4 py-3 text-[0.86rem] ${
                  status === 'success'
                    ? 'border-accent bg-accent-tint text-ink'
                    : 'border-red-600 bg-red-50 text-red-700 dark:bg-red-950/40 dark:text-red-300'
                }`}
              >
                {status === 'success'
                  ? FORMSPREE_ENDPOINT
                    ? 'Message sent. I will get back to you within 1–2 days.'
                    : 'Your email client is ready with your message.'
                  : 'Could not send right now. Please email bdektanghal@gmail.com directly.'}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
