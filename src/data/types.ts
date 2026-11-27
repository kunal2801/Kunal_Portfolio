/**
 * Content model. Every string here must trace back to the resume or to Kunal's explicit input.
 * Anything unconfirmed carries a `todo` note: it is shown in development and hidden in
 * production builds (see `showTodos` in lib/site.ts).
 */

export type Layer = 0 | 1 | 2 | 3

/**
 * A local image in /public (e.g. "/images/work/lis-dashboard.png").
 * width/height are the file's pixel size; they reserve space so nothing shifts.
 */
export type Media = {
  src: string
  alt: string
  width: number
  height: number
  caption?: string
}

export type ExternalLink = {
  label: string
  href: string
}

export type Profile = {
  /** Display name. Full name is not on the resume. */
  name: string
  todoFullName?: string
  /** Short title used in the hero and metadata. */
  title: string
  /** Job title as stated on the resume (used in the timeline). */
  jobTitle: string
  employer: string
  location: string
  timeZone: string
  timeZoneLabel: string
  heroLine: string
  heroMeta: string
  shortBio: string
  bio: string[]
  email: string
  links: { github: ExternalLink; linkedin: ExternalLink }
  /** "Open to" status, e.g. full-time / freelance. null until confirmed. */
  openTo: string | null
  /** Optional portrait for the About page. */
  headshot?: Media
  todos: string[]
}

export type DiagramNode = {
  id: string
  label: string
  /** Mono sub-label, e.g. the technology. */
  sub?: string
  /** Grid position (column, row), 0-based. */
  col: number
  row: number
  /** Visual variant: "planned" renders dashed (e.g. a migration target). */
  variant?: 'default' | 'planned' | 'external'
}

export type DiagramEdge = {
  from: string
  to: string
  label?: string
  dashed?: boolean
}

export type DiagramStep = {
  /** Nodes highlighted in this step. */
  active: string[]
  /** Ordered node ids the request dot travels through. */
  path?: string[]
}

export type Diagram = {
  title: string
  /** Text alternative for screen readers. */
  description: string
  cols: number
  rows: number
  nodes: DiagramNode[]
  edges: DiagramEdge[]
}

export type CaseSectionKind =
  'overview' | 'problem' | 'role' | 'stack' | 'decisions' | 'outcome' | 'links'

export type CaseSection = {
  kind: CaseSectionKind
  /** Mono label, e.g. "Overview". */
  label: string
  /** One-line statement heading. */
  heading: string
  body: string[]
  /** Optional single metric shown large. */
  metric?: { value: number; prefix?: string; suffix?: string; label: string }
  /** Optional screenshots or recordings shown under the section text. */
  media?: Media[]
  /** Which diagram step to show while this section is in view. */
  step: DiagramStep
  /** Unconfirmed details; dev-only. */
  todo?: string
}

export type Project = {
  slug: string
  index: string
  title: string
  kind: 'work' | 'personal'
  oneLiner: string
  org?: string
  role: string
  period: string
  stack: string[]
  links: ExternalLink[]
  /** True when there is no public demo/repo, e.g. employer systems. */
  internal: boolean
  diagram: Diagram
  sections: CaseSection[]
  todos: string[]
}

export type ExperienceItem = {
  period: string
  title: string
  org: string
  location?: string
  points: string[]
  kind: 'work' | 'education'
  note?: string
}

export type SkillGroup = {
  id: 'frontend' | 'backend' | 'data' | 'delivery' | 'foundations'
  label: string
  /** "used" = shown in a role or project; "listed" = on the resume's skills list only. */
  items: { name: string; evidence: 'used' | 'listed' }[]
}
