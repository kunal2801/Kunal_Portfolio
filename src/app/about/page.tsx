import type { Metadata } from 'next'
import { Layer } from '@/components/layout/Layer'
import { PageTransition } from '@/components/motion/PageTransition'
import { Reveal } from '@/components/motion/Reveal'
import { RevealImage } from '@/components/motion/RevealImage'
import { RevealText } from '@/components/motion/RevealText'
import { StackLayers } from '@/components/sections/StackLayers'
import { Todo } from '@/components/ui/Todo'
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
      <Layer layer={0} label="About" labelledBy="about-title">
        <div className="grid-page gap-y-10">
          <div className="col-span-full lg:col-span-5">
            <RevealText as="h1" id="about-title" trigger="load" className="t-statement">
              {profile.name}
            </RevealText>
            <p className="t-mono t-muted mt-4">
              {profile.title} · {profile.location}
            </p>
            <Todo>{profile.todoFullName}</Todo>
            {profile.headshot ? (
              <RevealImage media={profile.headshot} className="mt-10 max-w-sm" priority />
            ) : null}
          </div>
          <Reveal
            trigger="load"
            delay={0.2}
            className="col-span-full space-y-5 lg:col-span-6 lg:col-start-7"
          >
            {profile.bio.map((p) => (
              <p key={p} className="t-lead measure">
                {p}
              </p>
            ))}
          </Reveal>
        </div>
      </Layer>

      <Layer layer={1} label="Experience" labelledBy="experience-title">
        <h2 id="experience-title" className="sr-only">
          Experience and education
        </h2>
        <ol className="border-line border-b">
          {experience.map((item) => (
            <li key={item.title} className="grid-page border-line gap-y-4 border-t py-10">
              <p className="t-mono t-muted col-span-full lg:col-span-3">{item.period}</p>
              <div className="col-span-full lg:col-span-8 lg:col-start-5">
                <h3 className="t-h3">{item.title}</h3>
                <p className="t-muted mt-1">
                  {item.org}
                  {item.location ? `, ${item.location}` : ''}
                </p>
                {item.points.length ? (
                  <Reveal as="ul" staggerChildren className="mt-6 space-y-3">
                    {item.points.map((pt) => (
                      <li key={pt} className="measure flex gap-3">
                        <span
                          className="bg-accent mt-[0.6em] size-1.5 shrink-0 rounded-full"
                          aria-hidden="true"
                        />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </Reveal>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
      </Layer>

      <Layer layer={2} label="Stack" labelledBy="skills-title">
        <RevealText as="h2" id="skills-title" className="t-h2 mb-10">
          Skills, by layer
        </RevealText>
        <StackLayers includeFoundations />
      </Layer>

      <Layer layer={3} label="Credentials" labelledBy="credentials-title">
        <h2 id="credentials-title" className="sr-only">
          Certification and training
        </h2>
        <div className="grid-page gap-y-10">
          <div className="col-span-full lg:col-span-5">
            <h3 className="t-mono t-muted">Certification</h3>
            <ul className="mt-4 space-y-2">
              {certifications.map((c) => (
                <li key={c} className="t-lead">
                  {c}
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-full lg:col-span-6 lg:col-start-7">
            <h3 className="t-mono t-muted">Additional training</h3>
            <ul className="mt-4 space-y-2">
              {training.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </Layer>
    </PageTransition>
  )
}
