import Image from 'next/image'
import { WordHighlight } from '@/components/motion/WordHighlight'
import { ArrowLink } from '@/components/ui/ArrowLink'
import { certifications } from '@/data/experience'
import { profile } from '@/data/profile'

const portrait = profile.headshot ? (
  <Image
    src={profile.headshot.src}
    alt={profile.headshot.alt}
    width={160}
    height={200}
    sizes="96px"
    className="about-chip"
  />
) : null

/** One sentence, lit word by word as it is read, with the portrait set into the line. */
const STATEMENT = [
  { text: "I'm" },
  { text: 'Kunal', accent: true },
  ...(portrait ? [{ text: 'Portrait', media: portrait }] : []),
  { text: '—' },
  { text: 'a' },
  { text: 'software' },
  { text: 'developer' },
  { text: 'at' },
  { text: 'Global Checks AI', accent: true },
  { text: 'since' },
  { text: '2024,' },
  { text: 'building' },
  { text: 'platform' },
  { text: 'modules,' },
  { text: 'REST' },
  { text: 'APIs' },
  { text: 'and' },
  { text: 'the' },
  { text: 'SQL Server', accent: true },
  { text: 'beneath' },
  { text: 'them.' },
]

/** Meet the person: a large, scroll-lit introduction, then two short columns and the way on. */
export function AboutTeaser() {
  return (
    <section
      id="act-05"
      data-chapter="light"
      aria-labelledby="about-title"
      className="section-band"
    >
      <div className="shell">
        <h2 id="about-title" className="sr-only">
          About Kunal
        </h2>
        <WordHighlight tokens={STATEMENT} className="about-statement" />

        <div className="grid-page mt-[clamp(4rem,12svh,8rem)] gap-y-8">
          <p className="t-small text-muted col-span-full leading-relaxed sm:col-span-6 lg:col-span-3 lg:col-start-7">
            {profile.bio[1]}
          </p>
          <p className="t-small text-muted col-span-full leading-relaxed sm:col-span-6 lg:col-span-3 lg:col-start-10">
            {profile.bio[2]} {certifications[0]}.
          </p>
          <div className="col-span-full lg:col-span-4 lg:col-start-1 lg:row-start-1 lg:self-end">
            <ArrowLink href="/about">More about me</ArrowLink>
          </div>
        </div>
      </div>
    </section>
  )
}
