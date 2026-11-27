'use client'

import Image from 'next/image'
import { useRef } from 'react'
import type { Media } from '@/data/types'
import { gsap, useGSAP } from '@/lib/gsap'
import { onceInView } from '@/lib/inview'
import { dur, ease } from '@/lib/motion'

type Props = { media: Media; className?: string; priority?: boolean; sizes?: string }

/**
 * Image reveal: the frame unclips upward while the picture settles from a slight zoom.
 * Uses next/image (AVIF/WebP, lazy by default) with explicit dimensions, so there is no
 * layout shift. The clip only exists under html.motion; the alt text is always exposed.
 */
export function RevealImage({
  media,
  className = '',
  priority = false,
  sizes = '(min-width: 1024px) 40vw, 100vw',
}: Props) {
  const frame = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const el = frame.current
      if (!el || priority || !document.documentElement.classList.contains('motion')) return
      const img = el.querySelector('img')
      const tl = gsap
        .timeline({ paused: true })
        .fromTo(
          el,
          { clipPath: 'inset(100% 0% 0% 0%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: dur.reveal, ease: ease.inout },
        )
        .fromTo(img, { scale: 1.06 }, { scale: 1, duration: dur.reveal * 1.4, ease: ease.out }, 0)
      return onceInView(el, () => tl.play(), '0px 0px -10% 0px')
    },
    { scope: frame },
  )

  return (
    <figure className={className}>
      <div
        ref={frame}
        className="overflow-hidden rounded-[var(--radius-sm)] shadow-[inset_0_0_0_1px_var(--line)]"
      >
        <Image
          src={media.src}
          alt={media.alt}
          width={media.width}
          height={media.height}
          sizes={sizes}
          preload={priority}
          className="block h-auto w-full"
        />
      </div>
      {media.caption ? (
        <figcaption className="t-mono t-muted mt-3">{media.caption}</figcaption>
      ) : null}
    </figure>
  )
}
