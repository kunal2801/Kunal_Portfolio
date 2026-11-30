import { Resend } from 'resend'
import { contactSchema, type ContactResponse } from '@/lib/contact-schema'

/*
 * Contact endpoint: validate → rate limit → send through Resend.
 * Env (see .env.example): RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL.
 * Without a key it answers 503 "not_configured" and the form falls back to mailto.
 */

const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 5
// Best-effort, per server instance. Enough to blunt casual abuse on a portfolio.
const hits = new Map<string, number[]>()

function rateLimited(key: string) {
  const now = Date.now()
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS)
  recent.push(now)
  hits.set(key, recent)
  return recent.length > MAX_PER_WINDOW
}

const json = (body: ContactResponse, status: number) => Response.json(body, { status })

export async function POST(request: Request) {
  let payload: unknown
  try {
    payload = await request.json()
  } catch {
    return json({ ok: false, error: 'invalid', fields: {} }, 400)
  }

  const parsed = contactSchema.safeParse(payload)
  if (!parsed.success) {
    const fields: Record<string, string> = {}
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? 'form')
      fields[key] ??= issue.message
    }
    return json({ ok: false, error: 'invalid', fields }, 400)
  }

  // Honeypot filled: pretend success so bots learn nothing.
  if (parsed.data.company) return json({ ok: true }, 200)

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown'
  if (rateLimited(ip)) return json({ ok: false, error: 'rate_limited' }, 429)

  const apiKey = process.env.RESEND_API_KEY
  const to = process.env.CONTACT_TO_EMAIL
  const from = process.env.CONTACT_FROM_EMAIL
  if (!apiKey || !to || !from) return json({ ok: false, error: 'not_configured' }, 503)

  const { name, email, message } = parsed.data
  const resend = new Resend(apiKey)
  const { error } = await resend.emails.send({
    from,
    to: [to],
    replyTo: email,
    subject: `Portfolio message from ${name}`,
    text: `${message}\n\n— ${name} <${email}>`,
  })

  if (error) {
    console.error(JSON.stringify({ event: 'contact_send_failed', error: error.name }))
    return json({ ok: false, error: 'send_failed' }, 502)
  }
  return json({ ok: true }, 200)
}
