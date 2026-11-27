import Link from 'next/link'
import type { ComponentProps } from 'react'

/** Internal link that tags its navigation with the "route" view-transition type. */
export function TransitionLink(props: ComponentProps<typeof Link>) {
  return <Link transitionTypes={['route']} {...props} />
}
