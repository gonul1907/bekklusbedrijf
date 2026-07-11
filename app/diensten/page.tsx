import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import {
  Bath, Paintbrush, LayoutGrid, Wrench, Droplets,
  Layers, PaintBucket, Home, Building2, HardHat,
  CheckCircle2, ArrowRight, LucideIcon,
} from 'lucide-react'
import { SERVICES } from '@/lib/constants'
import CTABanner from '@/components/home/CTABanner'

export const metadata: Metadata = {
  title: 'Diensten – Badkamerrenovatie, Stucwerk, Tegelwerk & meer',
  description:
    'Bekklusbedrijf Renovatie biedt complete badkamerrenovaties, stucwerk, tegelwerk, loodgieterswerk, sanitairinstallatie en woningrenovaties in Zuid-Holland.',
  alternates: { canonical: 'https://bekklusbedrijf-renovatie.nl/diensten' },
}

const iconMap: Record<string, LucideIcon> = {
  Bath, Paintbrush, LayoutGrid, Wrench, Droplets,
  Layers, PaintBucket, Home, Building2, HardHat,
}

export default function DienstenPage() {
  return (
    <main className="pt-20">

      {/* ── Page hero ───────────────────────────────────────────────── */}
      <section className="relative h-64 sm:h-80 flex items-end overflow-hidden bg-navy-900">
        <Image
          src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=1600&q=80"
          alt="Diensten Bekklusbedrijf Renovatie"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-40"
        />
        <div className="relative z-10 container-custom pb-12">
          <span className="text-gold-400 text-xs font-bold uppercase tracking-widest">Diensten</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mt-2">
            Alles onder <span className="text-gradient-gold">één dak</span>
          </h1>
          <p className="text-white/65 mt-3 max-w-xl">
            Van badkamer tot binnenverbouwing — wij bieden een volledig pakket aan renovatiediensten voor heel Zuid-Holland.
          </p>
        </div>
      </section>

      {/* ── Services detail ─────────────────────────────────────────── */}
      <section className="section-padding bg-white">
        <div className="container-custom space-y-24">
          {SERVICES.map((service, i) => {
            const Icon = iconMap[service.icon] ?? Home
            const reversed = i % 2 !== 0

            return (
              <div
                key={service.id}
                id={service.slug}
                className={`lg:grid lg:grid-cols-2 lg:gap-16 lg:items-center scroll-mt-24 ${reversed ? 'lg:flex-row-reverse' : ''}`}
              >
                {/* Image */}
                <div className={`relative rounded-3xl overflow-hidden h-72 sm:h-96 shadow-card-hover ${reversed ? 'lg:order-last' : ''}`}>
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width:1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  {/* Icon badge */}
                  <div className="absolute top-5 left-5 w-14 h-14 rounded-2xl bg-gold-500 shadow-gold flex items-center justify-center">
                    <Icon className="w-7 h-7 text-navy-900" />
                  </div>
                </div>

                {/* Text */}
                <div className={`mt-8 lg:mt-0 ${reversed ? 'lg:order-first' : ''}`}>
                  <span className="text-gold-600 text-xs font-bold uppercase tracking-widest">
                    Dienst 0{i + 1}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-navy-900 mt-2 mb-4 leading-snug">
                    {service.title}
                  </h2>
                  <p className="text-navy-900/65 leading-relaxed mb-6">{service.description}</p>

                  {/* Feature list */}
                  <ul className="space-y-2.5 mb-8">
                    {service.features.map((f) => (
                      <li key={f} className="flex items-center gap-3 text-sm text-navy-900/80">
                        <CheckCircle2 className="w-5 h-5 text-gold-500 shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 px-6 py-3.5 bg-gold-500 text-navy-900 font-bold rounded-xl hover:bg-gold-400 transition-colors shadow-gold"
                  >
                    Offerte aanvragen
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      <CTABanner />
    </main>
  )
}
