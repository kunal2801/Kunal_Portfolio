'use client'

import { Check, Copy } from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { RollText } from '@/components/motion/RollText'
import { LocalTime } from '@/components/ui/LocalTime'
import { contactSchema, type ContactInput, type ContactResponse } from '@/lib/contact-schema'

type Status = 'idle' | 'sending' | 'sent' | 'error' | 'unavailable'
type FieldErrors = Partial<Record<keyof ContactInput, string>>

type Props = {
  email: string
  location: string
  timeZone: string
  timeZoneLabel: string
}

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

const fieldClass =
  'mt-2 block w-full border-0 border-b border-field bg-transparent px-0.5 py-2.5 text-[1rem] text-fg placeholder:text-muted/70 transition-colors focus:border-accent focus:outline-none aria-[invalid=true]:border-accent'

export function ContactForm({ email, location, timeZone, timeZoneLabel }: Props) {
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

  const validName = draft.name.trim().length >= 2
  const validEmail = contactSchema.shape.email.safeParse(draft.email).success
  const validMessage = draft.message.trim().length >= 10
  const completion =
    status === 'sent'
      ? 100
      : (topic ? 15 : 0) + (validName ? 25 : 0) + (validEmail ? 25 : 0) + (validMessage ? 35 : 0)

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

  return (
    <div className="grid-page items-start gap-y-10">
      <form
        noValidate
        onSubmit={onSubmit}
        className="border-line bg-bg/95 col-span-full space-y-8 border p-6 sm:p-8 lg:col-span-6"
        aria-describedby="form-status"
      >
        <div>
          <span className="t-mono text-muted">Inquiry type</span>
          <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Inquiry topic">
            {TOPICS.map((item) => {
              const selected = topic === item
              return (
                <button
                  key={item}
                  type="button"
                  aria-label={item}
                  aria-pressed={selected}
                  onClick={() => setTopic((prev) => (prev === item ? null : item))}
                  className={`t-mono roll-host min-h-9 rounded-[var(--radius-xs)] border px-3 py-1.5 text-xs transition-colors ${
                    selected
                      ? 'border-accent bg-accent text-on-accent'
                      : 'border-line bg-panel text-muted hover:border-field hover:text-fg'
                  }`}
                >
                  <RollText text={item} />
                </button>
              )
            })}
          </div>
        </div>

        <div>
          <span className="t-mono text-muted">Target stack (optional)</span>
          <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Target stack">
            {STACK_CHIPS.map((tag) => {
              const selected = stackTags.includes(tag)
              return (
                <button
                  key={tag}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => toggleStackTag(tag)}
                  className={`t-mono min-h-8 rounded-[var(--radius-xs)] border px-2.5 py-1 text-xs transition-colors ${
                    selected
                      ? 'border-accent bg-accent text-on-accent'
                      : 'border-line text-muted hover:border-field hover:text-fg'
                  }`}
                >
                  {selected ? '✓ ' : '+ '}
                  {tag}
                </button>
              )
            })}
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <label className="block">
            <span className="t-mono text-muted">Name</span>
            <input
              name="name"
              autoComplete="name"
              placeholder="Your name"
              required
              value={draft.name}
              className={fieldClass}
              aria-invalid={!!errors.name}
              aria-describedby={describedBy('name')}
              onChange={(e) => {
                setStatus((s) => (s === 'sent' ? 'idle' : s))
                setDraft((d) => ({ ...d, name: e.target.value }))
              }}
            />
            {errors.name ? (
              <span id="name-error" className="t-mono text-accent-text mt-2 block">
                {errors.name}
              </span>
            ) : null}
          </label>

          <label className="block">
            <span className="t-mono text-muted">Email</span>
            <input
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@company.com"
              required
              value={draft.email}
              className={fieldClass}
              aria-invalid={!!errors.email}
              aria-describedby={describedBy('email')}
              onChange={(e) => {
                setStatus((s) => (s === 'sent' ? 'idle' : s))
                setDraft((d) => ({ ...d, email: e.target.value }))
              }}
            />
            {errors.email ? (
              <span id="email-error" className="t-mono text-accent-text mt-2 block">
                {errors.email}
              </span>
            ) : null}
          </label>
        </div>

        <label className="block">
          <span className="t-mono text-muted">Message</span>
          <textarea
            name="message"
            rows={5}
            placeholder="Share the web app, API architecture, SQL optimization, or timeline you have in mind..."
            required
            value={draft.message}
            className={`${fieldClass} resize-y`}
            aria-invalid={!!errors.message}
            aria-describedby={describedBy('message')}
            onChange={(e) => {
              setStatus((s) => (s === 'sent' ? 'idle' : s))
              setDraft((d) => ({ ...d, message: e.target.value }))
            }}
          />
          {errors.message ? (
            <span id="message-error" className="t-mono text-accent-text mt-2 block">
              {errors.message}
            </span>
          ) : null}
        </label>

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

        <div className="flex flex-wrap items-center gap-x-6 gap-y-4 pt-2">
          <button
            type="submit"
            data-cursor="Send"
            className="btn roll-host"
            disabled={status === 'sending'}
          >
            <RollText text={status === 'sending' ? 'Sending...' : 'Send brief'} />
            <span className="arrow" aria-hidden="true">
              →
            </span>
          </button>
          <span className="t-muted text-sm">
            or{' '}
            <a href={mailto} className="link-u text-fg font-medium">
              email directly
            </a>
          </span>
        </div>

        <p id="form-status" role="status" aria-live="polite" className="t-mono min-h-[1.4em]">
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
      </form>

      {/* Live interactive brief receipt inspired by melon.studio/contact */}
      <aside
        aria-label="Live request brief preview"
        className="border-line bg-bg/95 col-span-full space-y-5 border p-6 sm:p-7 lg:sticky lg:top-24 lg:col-span-6"
      >
        <div className="border-line flex items-center justify-between border-b pb-4">
          <span className="t-mono text-fg">YOUR BRIEF / DRAFT</span>
          <span
            className={`t-mono rounded-[var(--radius-xs)] border px-2 py-0.5 text-xs ${
              status === 'sent' || completion >= 85
                ? 'border-accent bg-accent text-on-accent'
                : 'border-line text-muted'
            }`}
          >
            {status === 'sent' ? 'SENT ✓' : completion >= 85 ? 'READY' : 'DRAFT'}
          </span>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="t-mono text-muted">Brief completeness</span>
            <span className="t-mono text-accent-text tabular-nums">{completion}%</span>
          </div>
          <div
            role="progressbar"
            aria-label="Brief completeness"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={completion}
            className="bg-panel border-line h-2 w-full overflow-hidden rounded-[var(--radius-xs)] border"
          >
            <div
              className="bg-accent h-full transition-[width] duration-150 ease-out"
              style={{ width: `${completion}%` }}
            />
          </div>
        </div>

        <dl className="divide-line divide-y text-sm">
          <div className="flex items-baseline justify-between gap-4 py-2.5">
            <dt className="t-mono text-muted shrink-0">Topic</dt>
            <dd className="text-right font-medium">
              {topic ?? <span className="text-muted">Not selected</span>}
            </dd>
          </div>
          <div className="flex items-baseline justify-between gap-4 py-2.5">
            <dt className="t-mono text-muted shrink-0">From</dt>
            <dd className="text-right font-medium break-all">
              {draft.name.trim() || <span className="text-muted">—</span>}
            </dd>
          </div>
          <div className="flex items-baseline justify-between gap-4 py-2.5">
            <dt className="t-mono text-muted shrink-0">Reply to</dt>
            <dd className="text-right font-medium break-all">
              {draft.email.trim() || <span className="text-muted">—</span>}
            </dd>
          </div>
          <div className="flex items-baseline justify-between gap-4 py-2.5">
            <dt className="t-mono text-muted shrink-0">Stack</dt>
            <dd className="text-right">
              {stackTags.length ? (
                stackTags.join(', ')
              ) : (
                <span className="text-muted">Optional</span>
              )}
            </dd>
          </div>
          <div className="py-2.5">
            <dt className="t-mono text-muted">Note preview</dt>
            <dd className="text-muted mt-1.5 line-clamp-3 text-xs leading-relaxed">
              {draft.message.trim() || 'Start typing a message to preview your brief summary.'}
            </dd>
          </div>
        </dl>

        <div className="border-line space-y-3 border-t pt-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="t-mono text-muted">{location}</span>
            <LocalTime timeZone={timeZone} label={timeZoneLabel} />
          </div>

          <button
            type="button"
            onClick={copyEmail}
            data-cursor="Copy"
            className="bg-panel border-line hover:border-field t-mono flex w-full items-center justify-between rounded-[var(--radius-sm)] border px-3.5 py-2.5 text-xs transition-colors"
          >
            <span className="truncate">{email}</span>
            <span className="text-accent-text inline-flex shrink-0 items-center gap-1.5 pl-3">
              {copied ? (
                <>
                  <Check className="size-3.5" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="size-3.5" aria-hidden="true" />
                  <span>Copy</span>
                </>
              )}
            </span>
          </button>
        </div>
      </aside>
    </div>
  )
}
