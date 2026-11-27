import type { Metadata } from 'next'
import { ContactForm } from '@/components/contact/ContactForm'
import { Layer } from '@/components/layout/Layer'
import { PageTransition } from '@/components/motion/PageTransition'
import { RevealText } from '@/components/motion/RevealText'
import { LocalTime } from '@/components/ui/LocalTime'
import { Todo } from '@/components/ui/Todo'
import { profile } from '@/data/profile'

export const metadata: Metadata = {
  title: 'Contact',
  description: `Get in touch with ${profile.name}, a .NET developer in ${profile.location}.`,
  alternates: { canonical: '/contact' },
  openGraph: { url: '/contact' },
}

export default function ContactPage() {
  return (
    <PageTransition>
      <Layer
        layer={3}
        label="Contact"
        labelledBy="contact-title"
        className="min-h-[calc(100svh-4rem)]"
      >
        <div className="grid-page gap-y-12">
          <div className="col-span-full lg:col-span-5">
            {/* [inferred] copy, written for this site. */}
            <RevealText
              as="h1"
              id="contact-title"
              trigger="load"
              className="t-statement max-w-[12ch]"
            >
              Have a backend problem worth solving?
            </RevealText>
            <p className="t-lead measure mt-6">Send a message here, or email me directly.</p>

            <dl className="mt-10 space-y-4">
              <div>
                <dt className="t-mono t-muted">Email</dt>
                <dd>
                  <a href={`mailto:${profile.email}`} className="link-u break-all">
                    {profile.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="t-mono t-muted">Local time</dt>
                <dd>
                  <LocalTime
                    timeZone={profile.timeZone}
                    label={`${profile.timeZoneLabel} (UTC+5:30), ${profile.location}`}
                  />
                </dd>
              </div>
              <div>
                <dt className="t-mono t-muted">Elsewhere</dt>
                <dd className="flex gap-6">
                  <a
                    href={profile.links.github.href}
                    className="link-u"
                    target="_blank"
                    rel="me noopener"
                  >
                    GitHub{' '}
                    <span className="arrow arrow-ne" aria-hidden="true">
                      ↗
                    </span>
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                  <a
                    href={profile.links.linkedin.href}
                    className="link-u"
                    target="_blank"
                    rel="me noopener"
                  >
                    LinkedIn{' '}
                    <span className="arrow arrow-ne" aria-hidden="true">
                      ↗
                    </span>
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </dd>
              </div>
            </dl>
            <Todo>
              TODO(confirm): typical reply time, and whether you are open to full-time, freelance or
              both.
            </Todo>
          </div>

          <div className="col-span-full lg:col-span-6 lg:col-start-7">
            <ContactForm email={profile.email} />
          </div>
        </div>
      </Layer>
    </PageTransition>
  )
}
