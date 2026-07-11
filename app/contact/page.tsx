import type { Metadata } from 'next'
import Image from 'next/image'
import ContactForm from '@/components/contact/ContactForm'
import ContactInfo from '@/components/contact/ContactInfo'

export const metadata: Metadata = {
  title: 'Contact – Gratis Offerte Aanvragen',
  description:
    'Neem contact op met Bekklusbedrijf Renovatie in Schiedam voor een gratis en vrijblijvende offerte. Actief in heel Zuid-Holland.',
  alternates: { canonical: 'https://bekklusbedrijf-renovatie.nl/contact' },
}

export default function ContactPage() {
  return (
    <main className="pt-20">

      {/* ── Hero ────────────────────────────────────────────────────── */}
      <section className="relative h-56 sm:h-72 flex items-end overflow-hidden bg-navy-900">
        <Image
          src="https://images.unsplash.com/photo-1566312922674-2e9523e9c0b2?w=1600&q=80"
          alt="Contact Bekklusbedrijf Renovatie"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-35"
        />
        <div className="relative z-10 container-custom pb-10">
          <span className="text-gold-400 text-xs font-bold uppercase tracking-widest">Contact</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mt-2">
            Neem <span className="text-gradient-gold">contact</span> op
          </h1>
          <p className="text-white/65 mt-2">
            Gratis en vrijblijvende offerte aan huis. Wij reageren binnen 48 uur.
          </p>
        </div>
      </section>

      {/* ── Form + Info ─────────────────────────────────────────────── */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.6fr] gap-12 lg:gap-16 items-start">
            <ContactInfo />
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  )
}
