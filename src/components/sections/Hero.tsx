'use client'

import { ArrowUpRight, ChevronDown, Pause, Play } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { Singularity, type SingularityPlacement } from '@/components/motion/Singularity'
import { LocalTime } from '@/components/ui/LocalTime'
import { TransitionLink } from '@/components/ui/TransitionLink'
import { profile } from '@/data/profile'
import { projects } from '@/data/projects'

/** Singularity options (AppKade playground: primary=ff9a3c, secondary=8c3a12). */
const SINGULARITY = {
  size: 200,
  x: 0.5,
  y: 0.44,
  rotation: 0,
  speed: 1,
  turbulence: 1,
  brightness: 1,
  primary: '#ff9a3c',
  secondary: '#8c3a12',
  fade: 1,
  // Full device-pixel resolution (the library default is 0.75), so the disc stays crisp.
  quality: 1,
}

const d = (i: number) => ({ '--i': i }) as React.CSSProperties

/**
 * Where the ring sits and how big it is at rest. Mirrors `--hero-y` / `--hero-r` in
 * globals.css, so the name lands in the hole's dark centre and the intro clears the ring.
 */
const ring = (w: number, h: number) =>
  w < 768
    ? { y: 0.36, r: Math.min(130, w * 0.34) }
    : { y: h < 720 ? 0.38 : 0.42, r: Math.min(220, w * 0.17, h * 0.22) }

/** The ring at rest, turned slightly. The stage does not pin, so the hole never moves. */
const place: SingularityPlacement = (w, h) => {
  const { y, r } = ring(w, h)
  return { x: 0.5, y, size: r, rotation: -6 }
}

/**
 * Hero: one viewport. "Kunal" sits in the dark eye of a live black hole, with what he does, the
 * proof and the two ways in just below the ring. Nothing is pinned: it scrolls away with the page
 * like any other chapter, and the hole stops drawing once it is out of view.
 */
export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const [paused, setPaused] = useState(false)
  const [offscreen, setOffscreen] = useState(false)

  useEffect(() => {
    const sec = sectionRef.current
    if (!sec) return
    const io = new IntersectionObserver(([entry]) => setOffscreen(!entry.isIntersecting))
    io.observe(sec)
    return () => io.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="act-01"
      data-chapter="dark"
      aria-labelledby="hero-title"
      className="hero bg-bg text-fg relative -mt-16"
    >
      <div className="hero-stage relative h-svh overflow-hidden">
        <Singularity
          className="hero-hole"
          place={place}
          paused={paused || offscreen}
          options={SINGULARITY}
        />
        <div aria-hidden="true" className="hero-veil" />
        <div aria-hidden="true" className="hero-grain" />

        <div className="hero-name absolute inset-x-0 z-10 px-5 text-center">
          <h1
            id="hero-title"
            className="t-display text-[clamp(3.25rem,13vw,6rem)] leading-[0.95] tracking-[-0.04em]"
          >
            <span style={d(0)} className="hero-in inline-block">
              <NameMark />
            </span>
          </h1>
        </div>

        <div className="hero-intro absolute inset-x-0 z-20 flex flex-col items-center px-5 text-center">
          <p className="hero-in hero-tagline" style={d(1)}>
            {TAGLINE}
          </p>
          <Proof className="hero-in" style={d(2)} />
          <div
            className="hero-in mt-6 flex flex-wrap items-center justify-center gap-3"
            style={d(3)}
          >
            <HeroActions />
          </div>
        </div>

        <StageFooter paused={paused} setPaused={setPaused} />
      </div>
    </section>
  )
}

/** "Kunal" centred on the ring, with the full stop hung outside it in a lighter amber, held
 * off the bright side of the disc by a dark halo. */
function NameMark() {
  return (
    <span className="relative">
      {profile.name}
      <span className="hero-mark absolute left-full">.</span>
    </span>
  )
}

const TAGLINE =
  'Full-stack developer in Gurugram. I build the interface, the API and the data layer behind it.'

/** Proof, from the resume: time in production, the stack, and one measured result. */
const PROOF = [
  '2+ years in production',
  'React · ASP.NET Core · SQL Server',
  '−20% data-retrieval latency',
]

function Proof({ className = '', style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <ul
      aria-label="In brief"
      style={style}
      className={`text-fg/70 mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-sm [@media(max-height:700px)]:hidden ${className}`}
    >
      {PROOF.map((item, i) => (
        // On a phone the stack row gives way; the statement below names it anyway.
        <li key={item} className={`flex items-center gap-3 ${i === 1 ? 'max-sm:hidden' : ''}`}>
          {i > 0 ? (
            <span aria-hidden="true" className="bg-fg/30 size-1 rounded-full max-sm:hidden" />
          ) : null}
          {item}
        </li>
      ))}
    </ul>
  )
}

/** The site's two buttons: amber for the one action, glass for the other way in. */
function HeroActions() {
  return (
    <>
      <GlassButton asChild material="tinted" size="lg" className="bg-accent text-on-accent">
        <TransitionLink href="/contact">Let&apos;s talk</TransitionLink>
      </GlassButton>
      <GlassButton asChild size="lg" className="text-fg">
        <TransitionLink href="/work">See the work</TransitionLink>
      </GlassButton>
    </>
  )
}

function ProfileLinks({ className = '' }: { className?: string }) {
  return (
    <ul className={`flex items-center gap-3 ${className}`}>
      {[profile.links.github, profile.links.linkedin].map((link) => (
        <li key={link.href}>
          <a
            href={link.href}
            target="_blank"
            rel="me noopener"
            className="hover:text-fg inline-flex items-center gap-0.5 transition-colors"
          >
            {link.label}
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  )
}

/**
 * The bottom bar: pause and local time on the left, a scroll cue in the middle that says what is
 * below, availability and the profile links on the right. On a phone, availability takes its own
 * row above the rest.
 */
function StageFooter({
  paused,
  setPaused,
}: {
  paused: boolean
  setPaused: (fn: (p: boolean) => boolean) => void
}) {
  return (
    <>
      <div aria-hidden="true" className="hero-foot-scrim" />
      <div className="shell text-muted absolute inset-x-0 bottom-5 z-30 grid grid-cols-[1fr_auto_1fr] items-end gap-x-4 gap-y-3 text-sm">
        <p className="col-span-full flex items-center justify-center gap-2 lg:hidden">
          <span aria-hidden="true" className="live-dot" />
          Open to {profile.openTo}
        </p>

        <div className="flex items-center gap-3">
          <GlassButton
            size="sm"
            onClick={() => setPaused((p) => !p)}
            aria-pressed={paused}
            aria-label={paused ? 'Resume black hole animation' : 'Pause black hole animation'}
            icon={paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
            className="text-fg w-8 !px-0"
          />
          <p className="hidden tabular-nums md:block">
            {profile.location.split(',')[0]} ·{' '}
            <LocalTime timeZone={profile.timeZone} label={profile.timeZoneLabel} />
          </p>
        </div>

        <a
          href="#act-03"
          className="hero-cue hover:text-fg flex flex-col items-center transition-colors"
        >
          <span>
            Scroll<span className="max-sm:hidden"> · {projects.length} case studies</span>
          </span>
          <ChevronDown className="hero-cue__chev size-4" aria-hidden="true" />
        </a>

        <div className="flex items-center justify-end gap-5">
          <p className="hidden items-center gap-2 lg:flex">
            <span aria-hidden="true" className="live-dot" />
            Open to {profile.openTo}
          </p>
          <ProfileLinks />
        </div>
      </div>
    </>
  )
}
