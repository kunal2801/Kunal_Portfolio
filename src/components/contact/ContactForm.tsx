'use client'

import { useState, type FormEvent } from 'react'
import { Magnetic } from '@/components/motion/Magnetic'
import { contactSchema, type ContactInput, type ContactResponse } from '@/lib/contact-schema'

type Status = 'idle' | 'sending' | 'sent' | 'error' | 'unavailable'
type FieldErrors = Partial<Record<keyof ContactInput, string>>

const fieldClass =
  'mt-2 block w-full rounded-none border-0 border-b border-field bg-transparent px-0 py-3 text-[length:var(--step-1)] text-fg placeholder:text-muted focus:border-accent focus:outline-none focus-visible:outline-none aria-[invalid=true]:border-accent'

export function ContactForm({ email }: { email: string }) {
  const [status, setStatus] = useState<Status>('idle')
  const [errors, setErrors] = useState<FieldErrors>({})
  const [draft, setDraft] = useState<{ name: string; message: string }>({ name: '', message: '' })

  const mailto = `mailto:${email}?subject=${encodeURIComponent(
    draft.name ? `Hello from ${draft.name}` : 'Hello',
  )}&body=${encodeURIComponent(draft.message)}`

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>
    const parsed = contactSchema.safeParse(data)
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
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed.data),
      })
      const body = (await res.json()) as ContactResponse
      if (body.ok) {
        setStatus('sent')
        form.reset()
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
    <form noValidate onSubmit={onSubmit} className="space-y-8" aria-describedby="form-status">
      <div className="grid gap-8 sm:grid-cols-2">
        <label className="block">
          <span className="t-mono">Name</span>
          <input
            name="name"
            autoComplete="name"
            required
            className={fieldClass}
            aria-invalid={!!errors.name}
            aria-describedby={describedBy('name')}
            onChange={(e) => setDraft((d) => ({ ...d, name: e.target.value }))}
          />
          {errors.name ? (
            <span id="name-error" className="t-mono text-accent mt-2 block">
              {errors.name}
            </span>
          ) : null}
        </label>
        <label className="block">
          <span className="t-mono">Email</span>
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            className={fieldClass}
            aria-invalid={!!errors.email}
            aria-describedby={describedBy('email')}
          />
          {errors.email ? (
            <span id="email-error" className="t-mono text-accent mt-2 block">
              {errors.email}
            </span>
          ) : null}
        </label>
      </div>

      <label className="block">
        <span className="t-mono">Message</span>
        <textarea
          name="message"
          rows={6}
          required
          className={`${fieldClass} resize-y`}
          aria-invalid={!!errors.message}
          aria-describedby={describedBy('message')}
          onChange={(e) => setDraft((d) => ({ ...d, message: e.target.value }))}
        />
        {errors.message ? (
          <span id="message-error" className="t-mono text-accent mt-2 block">
            {errors.message}
          </span>
        ) : null}
      </label>

      {/* Honeypot, hidden from people and assistive tech. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Company
          <input name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
        <Magnetic>
          <button type="submit" className="btn" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Send message'}{' '}
            <span className="arrow" aria-hidden="true">
              →
            </span>
          </button>
        </Magnetic>
        <span className="t-muted">
          or{' '}
          <a href={mailto} className="link-u text-fg">
            email me directly
          </a>
        </span>
      </div>

      <p id="form-status" role="status" aria-live="polite" className="t-mono min-h-[1.4em]">
        {status === 'sent' && 'Sent. Thank you, I will reply by email.'}
        {status === 'error' &&
          'Something went wrong sending that. Please try again, or use the email link.'}
        {status === 'unavailable' && (
          <>
            The form isn&apos;t connected yet.{' '}
            <a href={mailto} className="link-u">
              Send it by email instead
            </a>
            ; your message is filled in.
          </>
        )}
      </p>
    </form>
  )
}
