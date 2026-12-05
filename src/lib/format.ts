import { isTodo } from '@/lib/site'

/** "Feb 2024 – present" → "2024 – Present". Unconfirmed periods give null, so nothing is shown. */
export function yearSpan(period: string | null | undefined) {
  if (!period || isTodo(period)) return null
  return period.replace(/\b[A-Z][a-z]{2} (?=\d{4})/g, '').replace(/present/i, 'Present')
}
