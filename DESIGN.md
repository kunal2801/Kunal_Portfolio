---
name: 'Event Horizon Glass'
description: 'An Apple pro-product page whose product is a person: true black and Apple light gray chapters, white and graphite tiles, frosted panes over motion, Liquid Glass controls and one amber light taken from the black hole.'
colors:
  horizon-amber: '#ff9a3c'
  horizon-amber-deep: '#a84a08'
  void-black: '#000000'
  void-surface: '#0b0b0d'
  void-panel: '#111113'
  graphite-tile: '#1c1c1e'
  void-ink: '#f5f5f7'
  void-secondary: '#a1a1a6'
  void-field: '#6e6e73'
  void-line: 'rgba(255, 255, 255, 0.12)'
  void-glass: 'rgba(28, 28, 30, 0.46)'
  void-glass-rim: 'rgba(255, 255, 255, 0.14)'
  apple-gray: '#f5f5f7'
  apple-gray-surface: '#ebebf0'
  apple-gray-panel: '#ececf0'
  white-tile: '#ffffff'
  paper-ink: '#1d1d1f'
  paper-secondary: '#6e6e73'
  paper-field: '#86868b'
  paper-line: 'rgba(0, 0, 0, 0.1)'
  paper-glass: 'rgba(255, 255, 255, 0.62)'
  paper-glass-rim: 'rgba(0, 0, 0, 0.06)'
  singularity-ember: '#8c3a12'
  live-green: '#30d158'
  live-green-deep: '#248a3d'
typography:
  display:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', Inter, system-ui, sans-serif"
    fontSize: 'clamp(3.25rem, 1.9rem + 5.4vw, 6rem)'
    fontWeight: 600
    lineHeight: 0.98
    letterSpacing: '-0.035em'
  statement:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', Inter, system-ui, sans-serif"
    fontSize: 'clamp(2.5rem, 1.6rem + 3.4vw, 4.75rem)'
    fontWeight: 600
    lineHeight: 1.04
    letterSpacing: '-0.032em'
  headline:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', Inter, system-ui, sans-serif"
    fontSize: 'clamp(2rem, 1.45rem + 2.1vw, 3.5rem)'
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: '-0.028em'
  title:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', Inter, system-ui, sans-serif"
    fontSize: 'clamp(1.3125rem, 1.15rem + 0.6vw, 1.75rem)'
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: '-0.018em'
  accent:
    fontFamily: "'Instrument Serif', 'New York', Georgia, serif"
    fontSize: '1.08em'
    fontWeight: 400
    letterSpacing: '-0.01em'
  lead:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', Inter, system-ui, sans-serif"
    fontSize: 'clamp(1.125rem, 1.05rem + 0.3vw, 1.3125rem)'
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: '-0.016em'
  body:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', Inter, system-ui, sans-serif"
    fontSize: 'clamp(1rem, 0.97rem + 0.12vw, 1.0625rem)'
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: '-0.011em'
  meta:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', Inter, system-ui, sans-serif"
    fontSize: '0.875rem'
    fontWeight: 400
    lineHeight: 1.4
  small:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', Inter, system-ui, sans-serif"
    fontSize: '0.9375rem'
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: '-0.01em'
  label:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', Inter, system-ui, sans-serif"
    fontSize: 'clamp(0.75rem, 0.73rem + 0.08vw, 0.8125rem)'
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: '-0.004em'
    fontFeature: "'tnum'"
  code:
    fontFamily: "'SF Mono', ui-monospace, 'JetBrains Mono', 'Cascadia Mono', monospace"
    fontSize: '11px'
    fontWeight: 400
    letterSpacing: '0.04em'
rounded:
  xs: '10px'
  sm: '14px'
  md: '20px'
  lg: '28px'
  pill: '999px'
spacing:
  '1': '4px'
  '2': '8px'
  '3': '12px'
  '4': '16px'
  '5': '24px'
  '6': '32px'
  '7': '48px'
  '8': '64px'
  '9': '96px'
  '10': '128px'
  section-y: 'clamp(5rem, 13svh, 9rem)'
components:
  button-primary-dark:
    backgroundColor: '{colors.horizon-amber}'
    textColor: '{colors.void-black}'
    rounded: '{rounded.pill}'
    height: '48px'
    padding: '0 24px'
  button-primary-light:
    backgroundColor: '{colors.horizon-amber-deep}'
    textColor: '{colors.white-tile}'
    rounded: '{rounded.pill}'
    height: '48px'
    padding: '0 24px'
  button-glass:
    backgroundColor: '{colors.void-glass}'
    textColor: '{colors.void-ink}'
    rounded: '{rounded.pill}'
    height: '48px'
    padding: '0 24px'
  segmented-active:
    backgroundColor: '{colors.void-ink}'
    textColor: '{colors.void-black}'
    rounded: '{rounded.pill}'
    height: '40px'
  tile-light:
    backgroundColor: '{colors.white-tile}'
    textColor: '{colors.paper-ink}'
    rounded: '{rounded.lg}'
    padding: '32px'
  tile-dark:
    backgroundColor: '{colors.graphite-tile}'
    textColor: '{colors.void-ink}'
    rounded: '{rounded.lg}'
    padding: '32px'
  field:
    textColor: '{colors.paper-ink}'
    padding: '10px 0'
  tag:
    backgroundColor: '{colors.paper-glass}'
    textColor: '{colors.paper-ink}'
    rounded: '{rounded.pill}'
    height: '36px'
    padding: '0 14px'
---

# Design System: Event Horizon Glass

<!-- impeccable:design-map -->
Name: Event Horizon Glass
Colors: primary: horizon-amber #ff9a3c; tertiary: singularity-ember #8c3a12; neutral: void-black #000000; status: live-green #30d158; primary: horizon-amber-deep #a84a08; neutral: void-surface #0b0b0d (+19 more in the sidecar)
Fonts: -apple-system (display, statement, headline, title, lead, body, meta, small, label); Instrument Serif (accent); SF Mono (code)
Spacing: 1 4px, 2 8px, 3 12px, 4 16px, 5 24px, 6 32px, 7 48px, 8 64px, 9 96px, 10 128px, section-y clamp(5rem, 13svh, 9rem)
Radius: xs 10px, sm 14px, md 20px, lg 28px, pill 999px
North Star: "Event Horizon Glass"
Rules:
- The Chapter Rule. Each section sets `data-chapter` to `dark` (true black) or `light` (Apple gray), and every role token (`--bg`, `--card`, `--fg`, `--accent`, `--glass`…) flips with it.
- The One Amber Rule. Amber is the only accent: bright amber on black with black ink, deep amber on light with white ink.
- The Six-Rem Ceiling Rule. Display type never exceeds 6rem, and no tracking goes below -0.04em.
- The Bare Heading Rule. A heading is not preceded by an eyebrow, kicker or section number.
- The One Serif Word Rule. At most one word or short phrase per heading turns to the serif italic, usually the last.
- (+1 more)
Elevation:
- Glass, dark: 0 24px 60px -24px rgba(0,0,0,0.75)
- Glass, light: 0 22px 50px -26px rgba(0,0,0,0.22)
- Tile lift: 0 24px 48px -28px rgba(0,0,0,0.28)
- Diagram node: inset 0 1px 0 var(--highlight), 0 1px 2px rgb(0 0 0 / 0.08)
Don't:
- Don't edit anything in `src/components/liquid-glass/`; it is a vendored kit.
- Don't hand-roll pill buttons or chips with plain markup when a Liquid Glass control fits.
- Don't add an eyebrow or kicker above a heading.
- Don't set display type above 6rem or tracking below -0.04em.
- Don't introduce a second accent hue or use bright amber on a light chapter.
- Don't style the same action two ways; "Let's talk" is always amber.
- Don't put a call to action, a pill or a menu sheet in the header; it is text links, counts and search.
- Don't set more than one serif word in a heading, or use the serif outside headings.
- Don't use a near-black for the black chapter; it is `#000`.
- Don't frost static content tiles; frosting is for content over motion.
Map: src/components/liquid-glass/
Map: src/lib/burn.ts
Map: src/lib/singularity.js
Full: .impeccable/design-full.md (read a section when you need its detail)
