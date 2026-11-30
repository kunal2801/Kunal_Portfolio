import type { Metadata } from 'next'
import { ContactForm } from '@/components/contact/ContactForm'
import { Layer } from '@/components/layout/Layer'
import { MaskedLines } from '@/components/motion/MaskedLines'
import { PageTransition } from '@/components/motion/PageTransition'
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
        ground="inverse"
        label="01 · Contact"
        labelledBy="contact-title"
        className="volumetric-glow !pb-12"
      >
        <div className="grid-page items-end gap-y-8">
          <div className="col-span-full lg:col-span-7">
            <MaskedLines
              as="h1"
              id="contact-title"
              className="t-statement max-w-[14ch]"
              lines={['Have a backend', { text: 'problem worth', italic: 'solving?' }]}
            />
            <p className="t-lead text-muted measure mt-5">
              Build your request below or copy my address directly. Every inquiry goes straight to
              my inbox.
            </p>
          </div>

          <dl className="col-span-full space-y-3 lg:col-span-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line)] pb-3">
              <dt className="t-mono t-muted">Email</dt>
              <dd>
                <a href={`mailto:${profile.email}`} className="link-u font-medium break-all">
                  {profile.email}
                </a>
              </dd>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line)] pb-3">
              <dt className="t-mono t-muted">Local time</dt>
              <dd>
                <LocalTime
                  timeZone={profile.timeZone}
                  label={`${profile.timeZoneLabel} (UTC+5:30), ${profile.location}`}
                />
              </dd>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <dt className="t-mono t-muted">Elsewhere</dt>
              <dd className="flex gap-6">
                <a
                  href={profile.links.github.href}
                  className="link-u font-medium"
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
                  className="link-u font-medium"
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
        </div>

        <Todo>
          TODO(confirm): typical reply time, and whether you are open to full-time, freelance or
          both.
        </Todo>
      </Layer>

      <Layer ground="surface" label="02 · Brief Builder" className="bg-dots">
        <ContactForm
          email={profile.email}
          location={profile.location}
          timeZone={profile.timeZone}
          timeZoneLabel={profile.timeZoneLabel}
        />
      </Layer>
    </PageTransition>
  )
}
