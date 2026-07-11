'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import {
  Bath, Paintbrush, LayoutGrid, Wrench, Droplets,
  Layers, PaintBucket, Home, Building2, HardHat,
  ArrowRight, LucideIcon,
} from 'lucide-react'
import { SERVICES } from '@/lib/constants'
import SectionTitle from '@/components/ui/SectionTitle'

// ── Icon map ──────────────────────────────────────────────────────────────────
const iconMap: Record<string, LucideIcon> = {
  Bath, Paintbrush, LayoutGrid, Wrench, Droplets,
  Layers, PaintBucket, Home, Building2, HardHat,
}

// ── Preview: first 6 services ─────────────────────────────────────────────────
const preview = SERVICES.slice(0, 6)

export default function ServicesSection() {
  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 lg:mb-16"
        >
          <SectionTitle
            label="Wat wij doen"
            title="Onze Diensten"
            highlight="Diensten"
            subtitle="Wij bieden een compleet pakket aan renovatiediensten voor particulieren en bedrijven in heel Zuid-Holland."
          />
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {preview.map((service, i) => {
            const Icon = iconMap[service.icon] ?? Home

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white rounded-2xl shadow-card overflow-hidden card-hover group"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width:640px) 100vw,(max-width:1024px) 50vw,33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-navy-900/30 group-hover:bg-navy-900/20 transition-colors duration-300" />

                  {/* Icon badge */}
                  <div className="absolute top-4 left-4 w-11 h-11 rounded-xl bg-gold-500 flex items-center justify-center shadow-gold">
                    <Icon className="w-5 h-5 text-navy-900" strokeWidth={2} />
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="font-bold text-navy-900 text-lg mb-2 leading-snug">{service.title}</h3>
                  <p className="text-navy-900/60 text-sm leading-relaxed mb-5">{service.shortDescription}</p>

                  {/* Features */}
                  <ul className="space-y-1.5 mb-5">
                    {service.features.slice(0, 3).map((f) => (
                      <li key={f} className="flex items-center gap-2 text-xs text-navy-900/70">
                        <span className="w-4 h-4 rounded-full bg-gold-500/15 text-gold-600 flex items-center justify-center text-[10px] font-bold shrink-0">✓</span>
                        {f}
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={`/diensten#${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-gold-600 hover:text-gold-500 text-sm font-semibold transition-colors group/link"
                  >
                    Meer informatie
                    <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-12"
        >
          <Link
            href="/diensten"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-navy-900 text-white font-semibold rounded-xl hover:bg-gold-500 hover:text-navy-900 transition-all duration-300 shadow-navy"
          >
            Alle diensten bekijken
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
