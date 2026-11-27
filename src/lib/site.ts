/** Canonical site URL. Set NEXT_PUBLIC_SITE_URL in production (see .env.example). */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000').replace(
  /\/$/,
  '',
)

/** TODO(confirm) placeholders are visible in development and hidden in production builds. */
export const showTodos =
  process.env.NEXT_PUBLIC_SHOW_TODOS === 'true' ||
  (process.env.NODE_ENV !== 'production' && process.env.NEXT_PUBLIC_SHOW_TODOS !== 'false')

export const isTodo = (value: string | null | undefined) =>
  !value || value.startsWith('TODO(confirm)')

export const nav = [
  { href: '/work', label: 'Work' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
] as const
