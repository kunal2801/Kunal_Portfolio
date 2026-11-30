import type { Metadata, Viewport } from 'next'
import { Geist, Instrument_Serif, JetBrains_Mono } from 'next/font/google'
import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import { MotionProvider } from '@/components/motion/MotionProvider'
import { SmoothScroll } from '@/components/motion/SmoothScroll'
import { ActIndicator } from '@/components/ui/ActIndicator'
import { CommandPalette } from '@/components/ui/CommandPalette'
import { PointerBadge } from '@/components/ui/PointerBadge'
import { profile } from '@/data/profile'
import { bootScript } from '@/lib/boot'
import { siteUrl } from '@/lib/site'
import '@/styles/globals.css'

const geist = Geist({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-geist',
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
    { media: '(prefers-color-scheme: dark)', color: '#07090d' },
    { media: '(prefers-color-scheme: light)', color: '#f4f5f7' },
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
      className={`${geist.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <meta name="page-type" content="software" />
        <meta name="site-kind" content="software" />
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body data-chapter="dark">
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
