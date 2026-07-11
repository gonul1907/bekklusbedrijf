import type { Metadata } from 'next'
import { Poppins } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import CookieBanner from '@/components/layout/CookieBanner'
import ScrollToTop from '@/components/ui/ScrollToTop'
import WhatsAppButton from '@/components/ui/WhatsAppButton'
import PhoneButton from '@/components/ui/PhoneButton'

// ── Font ──────────────────────────────────────────────────────────────────────
const poppins = Poppins({
  subsets:  ['latin'],
  weight:   ['300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-poppins',
  display:  'swap',
})

// ── Metadata ──────────────────────────────────────────────────────────────────
export const metadata: Metadata = {
  metadataBase: new URL('https://bekklusbedrijf-renovatie.nl'),
  title: {
    default:  'Bekklusbedrijf Renovatie | Badkamerrenovatie Schiedam & Rotterdam',
    template: '%s | Bekklusbedrijf Renovatie',
  },
  description:
    'Bekklusbedrijf Renovatie — specialist in complete badkamerrenovaties, stucwerk, tegelwerk en loodgieterswerk in Schiedam, Rotterdam en heel Zuid-Holland. Gratis offerte aan huis!',
  keywords: [
    'badkamer renovatie Schiedam',
    'badkamer renovatie Rotterdam',
    'stukadoor Schiedam',
    'loodgieter Schiedam',
    'tegelzetter Rotterdam',
    'woning renovatie',
    'badkamer verbouwen',
    'renovatiebedrijf Zuid-Holland',
    'stucwerk Schiedam',
    'tegelwerk Rotterdam',
    'badkamer verbouwen Rotterdam',
    'renovatie Delft',
    'renovatie Vlaardingen',
    'sanitair installatie Schiedam',
    'binnenverbouwing Rotterdam',
  ],
  authors:  [{ name: 'Bekklusbedrijf Renovatie' }],
  creator:  'Bekklusbedrijf Renovatie',
  robots: {
    index:     true,
    follow:    true,
    googleBot: {
      index:               true,
      follow:              true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet':       -1,
    },
  },
  openGraph: {
    type:      'website',
    locale:    'nl_NL',
    url:       'https://bekklusbedrijf-renovatie.nl',
    siteName:  'Bekklusbedrijf Renovatie',
    title:     'Bekklusbedrijf Renovatie | Badkamerrenovatie Schiedam & Rotterdam',
    description:
      'Specialist in badkamerrenovaties, stucwerk, tegelwerk en loodgieterswerk. Actief in Schiedam, Rotterdam, Den Haag en heel Zuid-Holland. Gratis offerte!',
    images: [
      {
        url:    'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=1200&q=80',
        width:  1200,
        height: 630,
        alt:    'Luxe badkamer renovatie door Bekklusbedrijf Renovatie',
      },
    ],
  },
  twitter: {
    card:        'summary_large_image',
    title:       'Bekklusbedrijf Renovatie | Badkamerrenovatie',
    description: 'Specialist in badkamerrenovaties en woningrenovaties in Zuid-Holland.',
  },
}

// ── Schema.org – LocalBusiness ────────────────────────────────────────────────
const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type':    'LocalBusiness',
  '@id':      'https://bekklusbedrijf-renovatie.nl',
  name:       'Bekklusbedrijf Renovatie',
  description:
    'Specialist in badkamerrenovaties, stucwerk, tegelwerk en loodgieterswerk in Zuid-Holland.',
  url:       'https://bekklusbedrijf-renovatie.nl',
  telephone: '+31686092694',
  email:     'bekklusbedrijfbadkamers@gmail.com',
  address: {
    '@type':          'PostalAddress',
    addressLocality:  'Schiedam',
    addressRegion:    'Zuid-Holland',
    addressCountry:   'NL',
  },
  geo: {
    '@type':    'GeoCoordinates',
    latitude:   51.9225,
    longitude:  4.3896,
  },
  areaServed: [
    'Schiedam', 'Rotterdam', 'Den Haag', 'Delft',
    'Vlaardingen', 'Maassluis', 'Spijkenisse',
    'Barendrecht', 'Capelle aan den IJssel',
  ],
  priceRange:    '€€',
  openingHours:  'Mo-Fr 08:00-18:00',
  image:
    'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800&q=80',
}

// ── Root layout ───────────────────────────────────────────────────────────────
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl" className={poppins.variable} suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
      </head>
      <body className="font-poppins antialiased">
        <Navbar />
        {children}
        <Footer />
        <CookieBanner />
        <ScrollToTop />
        <WhatsAppButton />
        <PhoneButton />
      </body>
    </html>
  )
}
