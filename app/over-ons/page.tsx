import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { CheckCircle2, ArrowRight } from 'lucide-react'
import SectionTitle from '@/components/ui/SectionTitle'
import CTABanner from '@/components/home/CTABanner'
import WhyUsSection from '@/components/home/WhyUsSection'

export const metadata: Metadata = {
  title: 'Over Ons – Bekklusbedrijf Renovatie',
  description:
    'Leer meer over Bekklusbedrijf Renovatie, uw specialist in badkamerrenovaties en woningrenovaties in Zuid-Holland. Kwaliteit, vakmanschap en eerlijkheid staan centraal.',
  alternates: { canonical: 'https://bekklusbedrijf-renovatie.nl/over-ons' },
}

const values = [
  { title: 'Kwaliteit voorop',           desc: 'Wij gebruiken uitsluitend hoogwaardige, duurzame materialen van erkende A-merken.' },
  { title: 'Netjes werken',              desc: 'Elke werkdag ruimen wij op en beschermen wij uw meubilair en vloeren.' },
  { title: 'Duidelijke communicatie',    desc: 'U weet altijd wat wij doen, wanneer en voor welke prijs. Geen verrassingen.' },
  { title: 'Klanttevredenheid centraal', desc: 'Uw woning, uw wensen. Wij werken totdat u 100% tevreden bent.' },
  { title: 'Betrouwbaar & eerlijk',      desc: 'Geen verborgen kosten, geen loze beloftes – alleen eerlijk vakmanschap.' },
  { title: 'Garantie op werk',           desc: 'Op al onze werkzaamheden geven wij garantie voor uw gemoedsrust.' },
]

export default function OverOnsPage() {
  return (
    <main className="pt-20">

      {/* ── Hero ────────────────────────────────────────────────────── */}
      <section className="relative h-72 sm:h-96 flex items-end overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1600&q=80"
          alt="Bekklusbedrijf Renovatie – vakmanschap"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-900/90 via-navy-900/50 to-navy-900/20" />
        <div className="relative z-10 container-custom pb-12">
          <span className="text-gold-400 text-xs font-bold uppercase tracking-widest">Over Ons</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mt-2">
            Uw Specialist in{' '}
            <span className="text-gradient-gold">Renovaties</span>
          </h1>
        </div>
      </section>

      {/* ── Story ───────────────────────────────────────────────────── */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="lg:grid lg:grid-cols-2 lg:gap-16 lg:items-center">

            {/* Text */}
            <div>
              <SectionTitle
                label="Ons verhaal"
                title="Wie zijn wij?"
                highlight="zijn wij?"
                centered={false}
                className="mb-8"
              />

              <div className="space-y-4 text-navy-900/70 leading-relaxed text-sm sm:text-base">
                <p>
                  <strong className="text-navy-900">Bekklusbedrijf Renovatie</strong> is een gespecialiseerd
                  renovatiebedrijf gevestigd in Schiedam, actief door heel Zuid-Holland. Wij zijn gespecialiseerd
                  in complete badkamerrenovaties, stucwerk, tegelwerk, loodgieterswerk en binnenverbouwingen voor
                  particulieren en bedrijven.
                </p>
                <p>
                  Onze kracht ligt in onze vakkennis, eerlijkheid en aandacht voor detail. Elke opdracht –
                  groot of klein – wordt uitgevoerd met hetzelfde enthousiasme en dezelfde toewijding. Wij
                  geloven dat goed vakmanschap begint met goed luisteren naar de klant.
                </p>
                <p>
                  Wij werken uitsluitend met hoogwaardige materialen en gecertificeerde vaklieden. Van het
                  eerste contact tot de uiteindelijke oplevering staat klanttevredenheid bij ons centraal.
                  Uw woning verdient het allerbeste, en dat leveren wij.
                </p>
              </div>

              <div className="mt-8 flex gap-4 flex-wrap">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gold-500 text-navy-900 font-bold rounded-xl hover:bg-gold-400 transition-colors shadow-gold"
                >
                  Neem contact op <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/diensten"
                  className="inline-flex items-center gap-2 px-6 py-3 border-2 border-navy-900 text-navy-900 font-semibold rounded-xl hover:bg-navy-900 hover:text-white transition-all"
                >
                  Onze diensten
                </Link>
              </div>
            </div>

            {/* Image */}
            <div className="mt-12 lg:mt-0 grid grid-cols-2 gap-4">
              <div className="relative rounded-2xl overflow-hidden h-56 sm:h-72">
                <Image
                  src="https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=600&q=80"
                  alt="Luxe badkamer renovatie"
                  fill
                  sizes="(max-width:1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
              <div className="relative rounded-2xl overflow-hidden h-56 sm:h-72 mt-6">
                <Image
                  src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80"
                  alt="Professioneel tegelwerk"
                  fill
                  sizes="(max-width:1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Values ──────────────────────────────────────────────────── */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <SectionTitle
            label="Onze kernwaarden"
            title="Waar wij voor staan"
            highlight="staan"
            subtitle="Elk project doen wij met toewijding, vakmanschap en transparantie."
            className="mb-12"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map(({ title, desc }) => (
              <div
                key={title}
                className="flex gap-4 p-6 bg-white rounded-2xl shadow-card border border-gray-100 card-hover"
              >
                <CheckCircle2 className="w-6 h-6 text-gold-500 shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold text-navy-900 mb-1.5">{title}</h3>
                  <p className="text-navy-900/60 text-sm leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why Us section ──────────────────────────────────────────── */}
      <WhyUsSection />

      {/* ── CTA ─────────────────────────────────────────────────────── */}
      <CTABanner />
    </main>
  )
}
