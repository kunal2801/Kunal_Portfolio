import type { Metadata } from 'next'
import { ArrowUpRight } from 'lucide-react'
import { ContactForm } from '@/components/contact/ContactForm'
import { MeltText } from '@/components/motion/MeltText'
import { PageTransition } from '@/components/motion/PageTransition'
import { LocalTime } from '@/components/ui/LocalTime'
import { Todo } from '@/components/ui/Todo'
import { profile } from '@/data/profile'

export const metadata: Metadata = {
  title: 'Contact',
  description: `Get in touch with ${profile.name}, a full-stack & .NET developer in ${profile.location}.`,
  alternates: { canonical: '/contact' },
  openGraph: { url: '/contact' },
}

export default function ContactPage() {
  const elsewhere = [profile.links.github, profile.links.linkedin]

  return (
    <PageTransition>
      <section
        data-chapter="dark"
        aria-labelledby="contact-title"
        className="section-band !pt-[calc(var(--section-y)+1rem)]"
      >
        <div className="shell grid-page items-end gap-y-12">
          <div className="col-span-full lg:col-span-7">
            <p className="flex items-center gap-3 text-sm">
              <span aria-hidden="true" className="live-dot" />
              Open to {profile.openTo}.
            </p>
            <MeltText
              as="h1"
              trigger="arrive"
              id="contact-title"
              className="t-display mt-6"
              text="Let's"
              italic="talk."
            />
          </div>

          <div className="col-span-full lg:col-span-5 lg:col-start-8">
            <p className="t-lead">
              Tell me about the product or system below, or write to me directly. Every message
              comes straight to me.
            </p>
            <dl className="case-meta mt-8">
              <div className="case-meta__row">
                <dt className="text-muted">Email</dt>
                <dd>
                  <a href={`mailto:${profile.email}`} className="link-u break-all">
                    {profile.email}
                  </a>
                </dd>
              </div>
              <div className="case-meta__row">
                <dt className="text-muted">Based in</dt>
                <dd className="tabular-nums">
                  {profile.location} ·{' '}
                  <LocalTime timeZone={profile.timeZone} label={profile.timeZoneLabel} />
                </dd>
              </div>
              <div className="case-meta__row">
                <dt className="text-muted">Elsewhere</dt>
                <dd className="flex flex-wrap gap-x-5 gap-y-1">
                  {elsewhere.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      className="link-u inline-flex items-center gap-1"
                      target="_blank"
                      rel="me noopener"
                    >
                      {link.label}
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ))}
                </dd>
              </div>
            </dl>
            <Todo>
              TODO(confirm): typical reply time, and whether you are open to full-time, freelance or
              both.
            </Todo>
          </div>
        </div>
      </section>

      <section data-chapter="dark" aria-label="Contact form" className="section-band !pt-0">
        <div className="shell">
          <div className="border-line border-t pt-[clamp(3rem,8svh,5rem)]">
            <ContactForm email={profile.email} />
          </div>
        </div>
      </section>
    </PageTransition>
  )
}
