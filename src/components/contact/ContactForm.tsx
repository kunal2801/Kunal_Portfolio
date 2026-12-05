'use client'

import { Check, Copy } from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { contactSchema, type ContactInput, type ContactResponse } from '@/lib/contact-schema'

type Status = 'idle' | 'sending' | 'sent' | 'error' | 'unavailable'
type FieldErrors = Partial<Record<keyof ContactInput, string>>

const TOPICS = [
  'Full-Stack Project',
  'Freelance Web App',
  'Backend & REST APIs',
  'SQL / Postgres Tuning',
  'Full-Time Role',
] as const

const STACK_CHIPS = [
  'ASP.NET Core',
  'SQL Server',
  'PostgreSQL',
  'REST API',
  'React / Next.js',
] as const

/** Words in the message, for the summary card. */
function countWords(text: string) {
  const t = text.trim()
  return t ? t.split(/\s+/).length : 0
}

/**
 * The contact form as open lines rather than boxes, beside a card that writes the message
 * back as it is filled in (who it is from, where to reply, what it is about) with a "Written"
 * meter. The topic and stack choices are folded into the message that is sent.
 */
export function ContactForm({ email }: { email: string }) {
  const [status, setStatus] = useState<Status>('idle')
  const [errors, setErrors] = useState<FieldErrors>({})
  const [topic, setTopic] = useState<string | null>(null)
  const [stackTags, setStackTags] = useState<string[]>([])
  const [draft, setDraft] = useState({ name: '', email: '', message: '' })
  const [company, setCompany] = useState('')
  const [copied, setCopied] = useState(false)
  const copyTimer = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (copyTimer.current !== null) window.clearTimeout(copyTimer.current)
    }
  }, [])

  const toggleStackTag = (tag: string) => {
    setStackTags((prev) =>
      prev.includes(tag) ? prev.filter((item) => item !== tag) : [...prev, tag],
    )
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      if (copyTimer.current !== null) window.clearTimeout(copyTimer.current)
      copyTimer.current = window.setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  const metaParts = [
    topic ? `Topic: ${topic}` : null,
    stackTags.length ? `Stack: ${stackTags.join(', ')}` : null,
  ].filter(Boolean)
  const composedMessage = metaParts.length
    ? `[${metaParts.join(' | ')}]\n\n${draft.message}`.slice(0, 4000)
    : draft.message

  const mailto = `mailto:${email}?subject=${encodeURIComponent(
    [topic, draft.name ? `from ${draft.name}` : null].filter(Boolean).join(' ') || 'Hello Kunal',
  )}&body=${encodeURIComponent(composedMessage)}`

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const parsed = contactSchema.safeParse({
      name: draft.name,
      email: draft.email,
      message: draft.message,
      company,
    })

    if (!parsed.success) {
      const next: FieldErrors = {}
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof ContactInput
        next[key] ??= issue.message
      }
      setErrors(next)
      const first = Object.keys(next)[0]
      if (first) (form.elements.namedItem(first) as HTMLElement | null)?.focus()
      return
    }

    setErrors({})
    setStatus('sending')

    const payload: ContactInput = {
      ...parsed.data,
      message: metaParts.length
        ? `[${metaParts.join(' | ')}]\n\n${parsed.data.message}`.slice(0, 4000)
        : parsed.data.message,
    }

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const body = (await res.json()) as ContactResponse
      if (body.ok) {
        setStatus('sent')
        setDraft({ name: '', email: '', message: '' })
        setTopic(null)
        setStackTags([])
        setCompany('')
      } else if (body.error === 'invalid') {
        setErrors(body.fields)
        setStatus('idle')
      } else if (body.error === 'not_configured') {
        setStatus('unavailable')
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  const describedBy = (k: keyof ContactInput) => (errors[k] ? `${k}-error` : undefined)

  // How far the message has come, from what the visitor has actually written: who they are,
  // where to reply, what it is about, and a message of some substance (60 words fills it).
  const words = countWords(draft.message)
  const emailOk = contactSchema.shape.email.safeParse(draft.email).success
  const written = Math.round(
    (draft.name.trim() ? 15 : 0) +
      (emailOk ? 20 : 0) +
      (topic ? 15 : 0) +
      (stackTags.length ? 5 : 0) +
      Math.min(45, (words / 60) * 45),
  )
  const ready = contactSchema.safeParse({ ...draft, company: '' }).success
  const summary: { label: string; value: string | null }[] = [
    { label: 'From', value: draft.name.trim() || null },
    { label: 'Reply to', value: draft.email.trim() || null },
    { label: 'About', value: topic },
    { label: 'Stack', value: stackTags.length ? stackTags.join(', ') : null },
    { label: 'Message', value: words ? `${words} ${words === 1 ? 'word' : 'words'}` : null },
  ]

  const onField = (key: 'name' | 'email' | 'message') => (value: string) => {
    setStatus((s) => (s === 'sent' ? 'idle' : s))
    setDraft((d) => ({ ...d, [key]: value }))
  }

  return (
    <div className="grid-page items-start gap-y-12">
      <form
        noValidate
        onSubmit={onSubmit}
        className="col-span-full space-y-14 lg:col-span-7"
        aria-describedby="form-status"
      >
        <fieldset>
          <legend className="t-h3">About you</legend>
          <div className="mt-6 grid gap-x-8 gap-y-8 sm:grid-cols-2">
            <label className="form-line">
              <span className="form-line__label">Your name</span>
              <input
                name="name"
                autoComplete="name"
                required
                value={draft.name}
                className="form-line__field"
                aria-invalid={!!errors.name}
                aria-describedby={describedBy('name')}
                onChange={(e) => onField('name')(e.target.value)}
              />
              {errors.name ? (
                <span id="name-error" className="form-line__error">
                  {errors.name}
                </span>
              ) : null}
            </label>

            <label className="form-line">
              <span className="form-line__label">Email</span>
              <input
                name="email"
                type="email"
                autoComplete="email"
                required
                value={draft.email}
                className="form-line__field"
                aria-invalid={!!errors.email}
                aria-describedby={describedBy('email')}
                onChange={(e) => onField('email')(e.target.value)}
              />
              {errors.email ? (
                <span id="email-error" className="form-line__error">
                  {errors.email}
                </span>
              ) : null}
            </label>
          </div>
        </fieldset>

        <fieldset>
          <legend className="t-h3">The work</legend>
          <p className="form-line__label mt-6">What is it about?</p>
          <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Inquiry topic">
            {TOPICS.map((item) => {
              const selected = topic === item
              return (
                <GlassButton
                  key={item}
                  material="tinted"
                  aria-pressed={selected}
                  onClick={() => setTopic((prev) => (prev === item ? null : item))}
                  className={selected ? 'bg-fg text-bg' : 'bg-card text-fg'}
                >
                  {item}
                </GlassButton>
              )
            })}
          </div>

          <p className="form-line__label mt-8">
            Stack <span className="opacity-75">(optional)</span>
          </p>
          <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Target stack">
            {STACK_CHIPS.map((tag) => {
              const selected = stackTags.includes(tag)
              return (
                <GlassButton
                  key={tag}
                  material="tinted"
                  size="sm"
                  aria-pressed={selected}
                  onClick={() => toggleStackTag(tag)}
                  className={selected ? 'bg-fg text-bg' : 'bg-card text-fg'}
                >
                  {tag}
                </GlassButton>
              )
            })}
          </div>

          <label className="form-line mt-10">
            <span className="form-line__label">What are we building?</span>
            <textarea
              name="message"
              rows={4}
              required
              value={draft.message}
              className="form-line__field resize-y"
              aria-invalid={!!errors.message}
              aria-describedby={`message-hint${errors.message ? ' message-error' : ''}`}
              onChange={(e) => onField('message')(e.target.value)}
            />
            <span id="message-hint" className="form-line__hint">
              The product or system, where it stands today, and your timeline.
            </span>
            {errors.message ? (
              <span id="message-error" className="form-line__error">
                {errors.message}
              </span>
            ) : null}
          </label>
        </fieldset>

        {/* Honeypot, hidden from people and assistive tech. */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label>
            Company
            <input
              name="company"
              tabIndex={-1}
              autoComplete="off"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
            />
          </label>
        </div>

        <div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
            <GlassButton
              type="submit"
              material="tinted"
              size="lg"
              disabled={status === 'sending'}
              className="bg-accent text-on-accent"
            >
              {status === 'sending' ? 'Sending…' : 'Send message'}
            </GlassButton>
            <span className="text-muted text-sm">
              or{' '}
              <a href={mailto} className="link-u text-fg font-medium">
                email directly
              </a>
            </span>
          </div>

          <p
            id="form-status"
            role="status"
            aria-live="polite"
            className="mt-4 min-h-[1.4em] text-sm"
          >
            {status === 'sent' && 'Sent. Thank you — I will reply directly by email.'}
            {status === 'error' &&
              'Something went wrong sending that. Please try again, or use the direct email link.'}
            {status === 'unavailable' && (
              <>
                Email delivery isn&apos;t connected on this host yet.{' '}
                <a href={mailto} className="link-u text-accent-text">
                  Open your email app
                </a>{' '}
                — your message is pre-filled.
              </>
            )}
          </p>
        </div>
      </form>

      {/* The message as it stands, filling in while the visitor writes */}
      <aside
        aria-label="Your message so far"
        className="brief card-surface col-span-full lg:sticky lg:top-8 lg:col-span-4 lg:col-start-9"
      >
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="font-semibold">Your message</h2>
          <span className={`brief__state${ready ? ' is-ready' : ''}`}>
            {status === 'sent' ? 'Sent' : ready ? 'Ready to send' : 'Draft'}
          </span>
        </div>

        <dl className="brief__rows">
          {summary.map((row) => (
            <div key={row.label} className="brief__row">
              <dt>{row.label}</dt>
              <dd className={row.value ? undefined : 'is-empty'}>{row.value ?? '—'}</dd>
            </div>
          ))}
        </dl>

        <div className="brief__meter">
          <p className="text-muted text-sm">Written</p>
          <p className="brief__pct">
            {written}
            <span>%</span>
          </p>
          <span className="brief__bar" aria-hidden="true">
            <span style={{ transform: `scaleX(${written / 100})` }} />
          </span>
        </div>

        <button type="button" onClick={copyEmail} className="brief__copy">
          <span className="truncate">{email}</span>
          <span className="text-accent-text inline-flex shrink-0 items-center gap-1.5">
            {copied ? (
              <>
                <Check className="size-3.5" aria-hidden="true" />
                Copied
              </>
            ) : (
              <>
                <Copy className="size-3.5" aria-hidden="true" />
                Copy
              </>
            )}
          </span>
        </button>
      </aside>
    </div>
  )
}
