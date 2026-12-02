import Image from 'next/image'
import type { Media } from '@/data/types'

type Props = { media: Media; className?: string; priority?: boolean; sizes?: string }

/**
 * Responsive next/image frame with explicit dimensions (zero CLS) and subtle hairline border.
 */
export function RevealImage({
  media,
  className = '',
  priority = false,
  sizes = '(min-width: 1024px) 40vw, 100vw',
}: Props) {
  return (
    <figure className={className}>
      <div className="border-line bg-panel overflow-hidden rounded-[var(--radius-xs)] border">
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
