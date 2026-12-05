import type { Metadata } from 'next'
import Image from 'next/image'
import { LiquidHeading } from '@/components/motion/LiquidHeading'
import { MeltText } from '@/components/motion/MeltText'
import { PageTransition } from '@/components/motion/PageTransition'
import { RevealList } from '@/components/motion/RevealWords'
import { ExperienceSection } from '@/components/sections/ExperienceSection'
import { ArrowLink } from '@/components/ui/ArrowLink'
import { Todo } from '@/components/ui/Todo'
import { profile } from '@/data/profile'

export const metadata: Metadata = {
  title: 'About',
  description: `${profile.shortBio} Experience, skills, education and certification.`,
  alternates: { canonical: '/about' },
  openGraph: { url: '/about' },
}

/** The three layers of a request, as on the resume, each with the case study that shows it. */
const DISCIPLINES = [
  {
    title: 'Interfaces',
    body: 'React front ends in JavaScript, styled with SCSS and Material UI, with Next.js on newer work.',
    href: '/work/chat-room-app',
    link: 'Chat Room Web App',
  },
  {
    title: 'APIs',
    body: 'ASP.NET Core MVC modules and RESTful Web APIs in C#, with EF Core or ADO.NET, JWT auth and Swagger docs.',
    href: '/work/dotnet-web-api',
    link: '.NET Core Web API',
  },
  {
    title: 'Data layers',
    body: 'SQL Server stored procedures, queries and indexes, tuned to cut retrieval latency by 20%, now moving to PostgreSQL.',
    href: '/work/query-performance-postgres-migration',
    link: 'Query performance',
  },
]

const TOOLS = [
  'React',
  'Next.js',
  'C#',
  'ASP.NET Core',
  'EF Core',
  'SQL Server',
  'PostgreSQL',
  'Firebase',
  'Git and GitHub',
  'Jira',
]

const ALSO =
  'ADO.NET, LINQ, REST, JWT auth, Swagger/OpenAPI, dependency injection, SCSS, Material UI, Docker, GitHub Actions'

export default function AboutPage() {
  const headshot = profile.headshot

  return (
    <PageTransition>
      {/* Who he is: one line with his face in it, then the portrait beside the longer story */}
      <section
        data-chapter="light"
        aria-labelledby="about-title"
        className="section-band !pt-[calc(var(--section-y)+1rem)]"
      >
        <div className="shell">
          <h1
            id="about-title"
            className="about-intro max-w-[18ch]"
            aria-label={`${profile.name} — full-stack developer in Gurugram.`}
          >
            <MeltText as="span" trigger="arrive" text={profile.name} />{' '}
            {headshot ? (
              <span className="about-intro__chip">
                <Image
                  src={headshot.src}
                  alt=""
                  width={96}
                  height={96}
                  sizes="96px"
                  preload
                  className="about-chip"
                />
              </span>
            ) : null}{' '}
            <MeltText
              as="span"
              trigger="arrive"
              start={profile.name.length}
              text="— full-stack developer in"
              italic="Gurugram."
            />
          </h1>
          <Todo>{profile.todoFullName}</Todo>

          <div className="grid-page mt-[clamp(3rem,9svh,6rem)] items-start gap-y-12">
            {headshot ? (
              <div className="col-span-full sm:col-span-6 lg:col-span-4">
                <Image
                  src={headshot.src}
                  alt={headshot.alt}
                  width={headshot.width}
                  height={headshot.height}
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
                  className="aspect-[4/5] w-full rounded-[var(--radius-lg)] object-cover"
                />
              </div>
            ) : null}
            <div className="col-span-full lg:col-span-6 lg:col-start-7">
              <p className="t-lead text-fg">{profile.bio[0]}</p>
              <div className="text-muted mt-8 grid gap-x-8 gap-y-5 leading-relaxed sm:grid-cols-2">
                {profile.bio.slice(1).map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <ArrowLink href="/work" className="mt-10">
                See the work
              </ArrowLink>
            </div>
          </div>
        </div>
      </section>

      {/* What he builds: the three layers of a request, as one line, then a column each */}
      <section data-chapter="dark" aria-labelledby="do-title" className="section-band">
        <div className="shell">
          <RevealList
            as="h2"
            id="do-title"
            label="What I build"
            items={DISCIPLINES.map((d) => d.title)}
            className="t-display"
          />
          <ul className="mt-[clamp(3rem,8svh,5rem)] grid gap-x-8 gap-y-10 md:grid-cols-3">
            {DISCIPLINES.map((d) => (
              <li key={d.title} className="border-line border-t pt-6">
                <h3 className="font-semibold">{d.title}</h3>
                <p className="text-muted mt-3 max-w-[38ch] leading-relaxed">{d.body}</p>
                <ArrowLink href={d.href} className="mt-6">
                  {d.link}
                </ArrowLink>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* The tools: the title holds the left while the names run as one line on the right */}
      <section data-chapter="light" aria-labelledby="tools-title" className="section-band">
        <div className="shell grid-page gap-y-10">
          <div className="col-span-full lg:col-span-5">
            <LiquidHeading id="tools-title" text="Tools" className="t-display" />
          </div>
          <div className="col-span-full lg:col-span-6 lg:col-start-7">
            <RevealList items={TOOLS} label="Main tools" className="t-h2" />
            <p className="text-muted mt-10 max-w-[56ch] leading-relaxed">Also: {ALSO}.</p>
          </div>
        </div>
      </section>

      <ExperienceSection detailed />
    </PageTransition>
  )
}
