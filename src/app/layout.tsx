import type { Metadata, Viewport } from 'next'
import { Instrument_Serif, Inter, JetBrains_Mono } from 'next/font/google'
import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import { MotionProvider } from '@/components/motion/MotionProvider'
import { projects } from '@/data/projects'
import { Preloader } from '@/components/motion/Preloader'
import { ChapterGround } from '@/components/motion/ChapterGround'
import { LiquidDefs } from '@/components/motion/LiquidHeading'
import { SmoothScroll } from '@/components/motion/SmoothScroll'
import { CommandPalette } from '@/components/ui/CommandPalette'
import { profile } from '@/data/profile'
import { bootScript } from '@/lib/boot'
import { siteUrl } from '@/lib/site'
import '@/styles/globals.css'

// SF Pro is the world's face (it renders natively on Apple devices, first in the stack);
// Inter with optical sizing is its open counterpart everywhere else.
const inter = Inter({
  subsets: ['latin'],
  axes: ['opsz'],
  variable: '--font-inter',
  display: 'swap',
})

// One emphasised word per heading is set in this serif italic.
const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: 'italic',
  variable: '--font-instrument',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains',
  display: 'swap',
})

const title = `${profile.name} · ${profile.title}`

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s · ${profile.name}` },
  description: profile.shortBio,
  applicationName: profile.name,
  authors: [{ name: profile.name, url: siteUrl }],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: profile.name,
    title,
    description: profile.shortBio,
    url: '/',
    locale: 'en_IN',
  },
  twitter: { card: 'summary_large_image', title, description: profile.shortBio },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#000000' },
    { media: '(prefers-color-scheme: light)', color: '#000000' },
  ],
  colorScheme: 'dark light',
}

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  jobTitle: profile.jobTitle,
  url: siteUrl,
  worksFor: { '@type': 'Organization', name: 'Global Checks AI Private Limited' },
  address: { '@type': 'PostalAddress', addressLocality: 'Gurugram', addressCountry: 'IN' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Dronacharya College of Engineering' },
  knowsAbout: ['ASP.NET Core', 'C#', 'SQL Server', 'PostgreSQL', 'REST APIs', 'React'],
  sameAs: [profile.links.github.href, profile.links.linkedin.href],
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      data-type="software"
      className={`${inter.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
      // Named outright so React keeps the root snapshot in every page change: the page burn
      // takes the whole screen, not only the page, from the clicked point.
      style={{ viewTransitionName: 'root' }}
      suppressHydrationWarning
    >
      <head>
        <meta name="page-type" content="software" />
        <meta name="site-kind" content="software" />
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body data-chapter="dark">
        <Preloader />
        <MotionProvider>
          <a href="#main" className="skip-link">
            Skip to content
          </a>
          <Header workCount={projects.length} />
          <main id="main" tabIndex={-1} className="relative flex-1 pt-16 outline-none">
            {children}
          </main>
          <Footer />
          <SmoothScroll />
          <ChapterGround />
          <LiquidDefs />
          <CommandPalette />
        </MotionProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd).replace(/</g, '\\u003c'),
          }}
        />
      </body>
    </html>
  )
}
