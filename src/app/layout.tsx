import type { Metadata, Viewport } from 'next'
import { Bricolage_Grotesque, Instrument_Serif, JetBrains_Mono } from 'next/font/google'
import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import { MotionProvider } from '@/components/motion/MotionProvider'
import { Preloader } from '@/components/motion/Preloader'
import { SmoothScroll } from '@/components/motion/SmoothScroll'
import { ActIndicator } from '@/components/ui/ActIndicator'
import { CommandPalette } from '@/components/ui/CommandPalette'
import { PointerBadge } from '@/components/ui/PointerBadge'
import { profile } from '@/data/profile'
import { bootScript } from '@/lib/boot'
import { siteUrl } from '@/lib/site'
import '@/styles/globals.css'

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-bricolage',
  display: 'swap',
})

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: ['400'],
  style: ['italic'],
  variable: '--font-serif',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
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
    { media: '(prefers-color-scheme: dark)', color: '#08090b' },
    { media: '(prefers-color-scheme: light)', color: '#f3efe8' },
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
      data-radius="sharp"
      className={`${bricolage.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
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
          <Header />
          <main id="main" tabIndex={-1} className="relative flex-1 pt-16 outline-none">
            {children}
          </main>
          <Footer />
          <div className="route-line" aria-hidden="true" />
          <SmoothScroll />
          <ActIndicator />
          <CommandPalette />
          <PointerBadge />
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
