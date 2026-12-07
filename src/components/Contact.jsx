import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { AlertCircle, ArrowRight, ArrowUpRight, Check, CheckCircle2, Copy, Loader2 } from 'lucide-react'
import SectionTitle from './SectionTitle'
import { FAST_EASE, Reveal } from './Motion'

const FORMSPREE_ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT || ''
const CONTACT_EMAIL = 'bdektanghal@gmail.com'
const initial = { name: '', email: '', subject: '', message: '' }

function Field({ id, label, error, children }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className="text-[0.76rem] font-semibold uppercase tracking-[0.08em] text-muted"
      >
        {label}
      </label>
      {children}
      <AnimatePresence initial={false}>
        {error && (
          <motion.p
            key={error}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16, ease: FAST_EASE }}
            className="text-xs font-medium text-red-600 dark:text-red-400"
            role="alert"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Contact() {
  const [form, setForm] = useState(initial)
  const [status, setStatus] = useState('idle')
  const [errors, setErrors] = useState({})
  const [copied, setCopied] = useState(false)
  const prefersReduced = useReducedMotion()

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      // Clipboard unavailable
    }
  }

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
    'w-full rounded-[6px] border border-line-strong/80 bg-paper px-3.5 py-3 text-[0.92rem] text-ink placeholder:text-subtle outline-none transition-[border-color,background-color,box-shadow] duration-200 focus:border-accent focus:bg-card focus:shadow-[0_0_0_3px_var(--accent-tint)]'

  return (
    <section id="contact" className="bg-paper">
      <div className="wrap section-pad">
        <div className="grid items-start gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
          <div>
            <SectionTitle
              title="Start a conversation"
              description="Available for software development internships, junior developer roles, and internal tool collaborations."
            />

            <Reveal delay={0.08}>
              <dl className="mt-10 border-t border-line-strong/70">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line py-4 text-[0.9rem]">
                  <dt className="font-mono text-[0.72rem] uppercase tracking-[0.1em] text-subtle">
                    Email
                  </dt>
                  <dd className="flex items-center gap-2 font-medium text-ink">
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="transition-colors hover:text-accent"
                    >
                      {CONTACT_EMAIL}
                    </a>
                    <button
                      type="button"
                      onClick={copyEmail}
                      aria-label={copied ? 'Email copied' : 'Copy email address'}
                      className="inline-flex min-h-[30px] items-center gap-1 rounded-[5px] border border-line bg-surface px-2.5 text-[0.72rem] font-medium text-muted transition-[border-color,color,background-color] duration-200 hover:border-accent hover:bg-accent-tint hover:text-accent"
                    >
                      {copied ? (
                        <>
                          <Check size={12} strokeWidth={2.2} className="text-accent" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy size={12} strokeWidth={1.75} />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </dd>
                </div>

                <div className="flex items-baseline justify-between gap-4 border-b border-line py-4 text-[0.9rem]">
                  <dt className="font-mono text-[0.72rem] uppercase tracking-[0.1em] text-subtle">
                    Location
                  </dt>
                  <dd className="font-medium text-ink">Batangas, Philippines</dd>
                </div>

                <div className="flex items-baseline justify-between gap-4 border-b border-line py-4 text-[0.9rem]">
                  <dt className="font-mono text-[0.72rem] uppercase tracking-[0.1em] text-subtle">
                    Profiles
                  </dt>
                  <dd className="flex items-center gap-3 font-medium text-ink">
                    <a
                      href="https://github.com/fms-mn"
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex items-center gap-0.5 transition-colors hover:text-accent"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight
                        size={13}
                        strokeWidth={1.75}
                        className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </a>
                    <span className="text-subtle" aria-hidden="true">·</span>
                    <a
                      href="https://www.linkedin.com/in/benedict-tanghal-04b286423/"
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex items-center gap-0.5 transition-colors hover:text-accent"
                    >
                      <span>LinkedIn</span>
                      <ArrowUpRight
                        size={13}
                        strokeWidth={1.75}
                        className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </a>
                  </dd>
                </div>

                <div className="flex items-baseline justify-between gap-4 border-b border-line py-4 text-[0.9rem]">
                  <dt className="font-mono text-[0.72rem] uppercase tracking-[0.1em] text-subtle">
                    Response
                  </dt>
                  <dd className="font-medium text-ink">Within 1–2 days</dd>
                </div>
              </dl>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <form
              onSubmit={submit}
              noValidate
              aria-label="Contact form"
              className="editorial-card rounded-[12px] p-6 ring-1 ring-line/80 sm:p-9 lg:p-10"
            >
              <div className="mb-7 border-b border-line pb-6">
                <h3 className="font-serif text-[1.72rem] font-medium tracking-[-0.015em] text-ink">
                  Send a message
                </h3>
                <p className="mt-1 text-[0.86rem] text-muted">All fields are required.</p>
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
                    className={`${inputClass} min-h-[138px] resize-y`}
                    name="message"
                    value={form.message}
                    onChange={update}
                    placeholder="Share a few details about what you're working on."
                    aria-invalid={!!errors.message}
                  />
                </Field>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  className="btn-solid group disabled:opacity-60"
                  disabled={status === 'sending'}
                >
                  {status === 'sending' ? (
                    <>
                      <Loader2 size={15} className="animate-spin" /> Sending…
                    </>
                  ) : (
                    <>
                      <span>Send message</span>
                      <ArrowRight
                        size={15}
                        strokeWidth={1.75}
                        className="transition-transform duration-200 group-hover:translate-x-1"
                      />
                    </>
                  )}
                </button>
                <p className="text-[0.8rem] text-subtle">Replies go directly to your inbox.</p>
              </div>

              <AnimatePresence>
                {(status === 'success' || status === 'error') && (
                  <motion.div
                    initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.22, ease: FAST_EASE }}
                    aria-live="polite"
                    className={`mt-5 flex items-start gap-3 rounded-[8px] border px-4 py-3.5 text-[0.86rem] ${
                      status === 'success'
                        ? 'border-accent/35 bg-accent-tint text-ink'
                        : 'border-red-500/40 bg-red-50 text-red-700 dark:bg-red-950/40 dark:text-red-300'
                    }`}
                  >
                    {status === 'success' ? (
                      <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                    ) : (
                      <AlertCircle size={17} className="mt-0.5 shrink-0" aria-hidden="true" />
                    )}
                    <p>
                      {status === 'success'
                        ? FORMSPREE_ENDPOINT
                          ? 'Message sent. I will get back to you within 1–2 days.'
                          : 'Your email client is ready with your message.'
                        : 'Could not send right now. Please email bdektanghal@gmail.com directly.'}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
