import { Layer } from '@/components/layout/Layer'
import { Magnetic } from '@/components/motion/Magnetic'
import { RevealText } from '@/components/motion/RevealText'
import { TransitionLink } from '@/components/ui/TransitionLink'
import { profile } from '@/data/profile'

export function ContactCTA() {
  return (
    <Layer layer={3} label="Core" labelledBy="cta-title">
      <div className="grid-page items-end gap-y-10">
        {/* [inferred] copy, written for this site. */}
        <RevealText
          as="h2"
          id="cta-title"
          className="t-statement col-span-full max-w-[14ch] lg:col-span-8"
        >
          Let&apos;s build something reliable.
        </RevealText>
        <div className="col-span-full flex flex-col items-start gap-6 lg:col-span-4 lg:items-end">
          <a href={`mailto:${profile.email}`} className="link-u t-lead break-all">
            {profile.email}
          </a>
          <Magnetic>
            <TransitionLink href="/contact" className="btn">
              Contact{' '}
              <span className="arrow" aria-hidden="true">
                →
              </span>
            </TransitionLink>
          </Magnetic>
        </div>
      </div>
    </Layer>
  )
}
