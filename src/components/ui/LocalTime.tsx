'use client'

import { useSyncExternalStore } from 'react'

function subscribe(cb: () => void) {
  const id = window.setInterval(cb, 15_000)
  return () => window.clearInterval(id)
}

/** Live local time in a fixed time zone. Renders "--:--" on the server to avoid hydration drift. */
export function LocalTime({ timeZone, label }: { timeZone: string; label: string }) {
  const time = useSyncExternalStore(
    subscribe,
    () =>
      new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone }).format(
        new Date(),
      ),
    () => '--:--',
  )
  return (
    <span>
      <time suppressHydrationWarning>{time}</time> {label}
    </span>
  )
}
