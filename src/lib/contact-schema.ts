import { z } from 'zod'

/** Shared by the form (client-side hints) and the API route (authoritative validation). */
export const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name.').max(80, 'That name is a bit long.'),
  email: z.email('Please enter a valid email address.').max(200),
  message: z
    .string()
    .trim()
    .min(10, 'A little more detail helps (10+ characters).')
    .max(4000, 'Please keep it under 4000 characters.'),
  /** Honeypot: real people leave it empty. */
  company: z.string().max(0).optional().or(z.literal('')),
})

export type ContactInput = z.infer<typeof contactSchema>

export type ContactResponse =
  | { ok: true }
  | { ok: false; error: 'invalid'; fields: Partial<Record<keyof ContactInput, string>> }
  | { ok: false; error: 'rate_limited' | 'not_configured' | 'send_failed' }
