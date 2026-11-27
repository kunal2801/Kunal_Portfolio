import type { Metadata, Viewport } from 'next'
import { IBM_Plex_Mono, Instrument_Sans } from 'next/font/google'
import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import { LayerScroll } from '@/components/motion/LayerScroll'
import { Preloader } from '@/components/motion/Preloader'
import { SmoothScroll } from '@/components/motion/SmoothScroll'
import { Trace } from '@/components/motion/Trace'
import { profile } from '@/data/profile'
import { bootScript } from '@/lib/boot'
import { siteUrl } from '@/lib/site'
import '@/styles/globals.css'

const instrument = Instrument_Sans({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-instrument',
  display: 'swap',
})

const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-plex-mono',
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
    { media: '(prefers-color-scheme: light)', color: '#f2f1ec' },
    { media: '(prefers-color-scheme: dark)', color: '#1e2125' },
  ],
  colorScheme: 'light dark',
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
      className={`${instrument.variable} ${plexMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Preloader />
        <Header />
        <main id="main" tabIndex={-1} className="relative flex-1 pt-16 outline-none">
          <Trace />
          {children}
        </main>
        <Footer />
        <div className="route-line" aria-hidden="true" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd).replace(/</g, '\\u003c'),
          }}
        />
        <SmoothScroll />
        <LayerScroll />
      </body>
    </html>
  )
}
