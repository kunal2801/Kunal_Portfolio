'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { ComponentProps, MouseEvent } from 'react'
import { armBurn } from '@/lib/burn'

const CASE_STUDY = /^\/work\/[^/?#]+/

/** Where the click landed, or the link's centre when it came from the keyboard. */
function clickPoint(event: MouseEvent<HTMLAnchorElement>) {
  if (event.detail !== 0) return [event.clientX, event.clientY] as const
  const r = event.currentTarget.getBoundingClientRect()
  return [r.left + r.width / 2, r.top + r.height / 2] as const
}

/**
 * Internal link that names the page change for the view transition: a case study opening or
 * closing is a `sheet`; every other page change is a `route`, which burns through the old page
 * from the point that was clicked (src/lib/burn.ts).
 */
export function TransitionLink({ onClick, ...props }: ComponentProps<typeof Link>) {
  const pathname = usePathname()
  const href = typeof props.href === 'string' ? props.href : (props.href.pathname ?? '')
  const sheet = CASE_STUDY.test(href) || CASE_STUDY.test(pathname)

  return (
    <Link
      transitionTypes={[sheet ? 'sheet' : 'route']}
      onClick={(event) => {
        onClick?.(event)
        const plain =
          !event.defaultPrevented &&
          event.button === 0 &&
          !event.metaKey &&
          !event.ctrlKey &&
          !event.shiftKey &&
          !event.altKey
        if (plain && !sheet) armBurn(...clickPoint(event))
      }}
      {...props}
    />
  )
}
