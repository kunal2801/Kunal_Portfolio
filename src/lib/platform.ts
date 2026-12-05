import { useSyncExternalStore } from 'react'

const noop = () => () => {}

type UAData = { platform?: string }

const isApple = () => {
  const nav = navigator as Navigator & { userAgentData?: UAData }
  return /mac|iphone|ipad|ipod/i.test(nav.userAgentData?.platform || nav.platform || nav.userAgent)
}

/** The modifier for keyboard shortcuts on this device: "⌘" on Apple, "Ctrl" elsewhere. Null on
 * the server, so nothing platform-specific is rendered before hydration. */
export function useModKey() {
  return useSyncExternalStore(
    noop,
    () => (isApple() ? '⌘' : 'Ctrl'),
    () => null,
  )
}
