import type { Metadata } from 'next'
import { Layer } from '@/components/layout/Layer'
import { MaskedLines } from '@/components/motion/MaskedLines'
import { PageTransition } from '@/components/motion/PageTransition'
import { Reveal } from '@/components/motion/Reveal'
import { RevealImage } from '@/components/motion/RevealImage'
import { RollText } from '@/components/motion/RollText'
import { StackLayers } from '@/components/sections/StackLayers'
import { Todo } from '@/components/ui/Todo'
import { TransitionLink } from '@/components/ui/TransitionLink'
import { certifications, experience, training } from '@/data/experience'
import { profile } from '@/data/profile'

export const metadata: Metadata = {
  title: 'About',
  description: `${profile.shortBio} Experience, skills, education and certification.`,
  alternates: { canonical: '/about' },
  openGraph: { url: '/about' },
}

export default function AboutPage() {
  return (
    <PageTransition>
      <Layer
        ground="inverse"
        label="01 · About"
        labelledBy="about-title"
        className="volumetric-glow"
      >
        <div className="grid-page gap-y-10">
          <div className="col-span-full lg:col-span-5">
            <MaskedLines
              as="h1"
              id="about-title"
              className="t-statement"
              lines={[profile.name, { text: 'Backend', italic: 'craft.' }]}
            />
            <p className="t-mono text-accent mt-4">
              {profile.title} · {profile.location}
            </p>
            <Todo>{profile.todoFullName}</Todo>
            {profile.headshot ? (
              <RevealImage media={profile.headshot} className="mt-8 max-w-sm" priority />
            ) : null}
          </div>
          <Reveal trigger="load" delay={0.12} className="col-span-full space-y-5 lg:col-span-7">
            {profile.bio.map((p) => (
              <p key={p} className="t-lead measure text-muted first:text-fg">
                {p}
              </p>
            ))}
            <div className="flex flex-wrap gap-3 pt-4">
              <TransitionLink href="/work" className="btn roll-host">
                <RollText text="Explore systems" />
                <span className="arrow" aria-hidden="true">
                  →
                </span>
              </TransitionLink>
              <TransitionLink href="/contact" className="btn btn-secondary roll-host">
                <RollText text="Start a brief" />
              </TransitionLink>
            </div>
          </Reveal>
        </div>
      </Layer>

      <Layer
        ground="surface"
        label="02 · Experience"
        labelledBy="experience-title"
        className="bg-dots"
      >
        <h2 id="experience-title" className="t-h2 mb-10">
          Experience &amp; <span className="t-serif-italic text-accent">education</span>
        </h2>
        <ol className="space-y-6">
          {experience.map((item) => (
            <li key={item.title} className="card-surface work-sweep grid-page gap-y-4 p-6 sm:p-8">
              <p className="t-mono text-accent col-span-full lg:col-span-3">{item.period}</p>
              <div className="col-span-full lg:col-span-9">
                <h3 className="t-h3">{item.title}</h3>
                <p className="t-muted mt-1">
                  {item.org}
                  {item.location ? `, ${item.location}` : ''}
                </p>
                {item.points.length ? (
                  <ul className="mt-6 space-y-3">
                    {item.points.map((pt) => (
                      <li key={pt} className="measure flex gap-3">
                        <span
                          className="bg-accent mt-[0.55em] size-1.5 shrink-0 rounded-full"
                          aria-hidden="true"
                        />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
      </Layer>

      <Layer
        ground="inverse"
        label="03 · Stack"
        labelledBy="skills-title"
        className="volumetric-glow"
      >
        <h2 id="skills-title" className="t-h2 mb-10">
          Skills, by <span className="t-serif-italic text-accent">layer</span>
        </h2>
        <StackLayers includeFoundations />
      </Layer>

      <Layer ground="base" label="04 · Credentials" labelledBy="credentials-title">
        <h2 id="credentials-title" className="t-h2 mb-10">
          Certification &amp; <span className="t-serif-italic text-accent">training</span>
        </h2>
        <div className="grid-page gap-y-6">
          <div className="card-surface col-span-full p-6 sm:p-8 lg:col-span-5">
            <h3 className="t-mono t-muted">Certification</h3>
            <ul className="mt-4 space-y-3">
              {certifications.map((c) => (
                <li key={c} className="t-lead">
                  {c}
                </li>
              ))}
            </ul>
          </div>
          <div className="card-surface col-span-full p-6 sm:p-8 lg:col-span-7">
            <h3 className="t-mono t-muted">Additional training</h3>
            <ul className="mt-4 space-y-3">
              {training.map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <span
                    className="bg-accent mt-[0.55em] size-1.5 shrink-0 rounded-full"
                    aria-hidden="true"
                  />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Layer>
    </PageTransition>
  )
}
