'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { MapPin } from 'lucide-react'
import { PROJECTS } from '@/lib/constants'
import type { ProjectCategory } from '@/types'
import SectionTitle from '@/components/ui/SectionTitle'
import CTABanner from '@/components/home/CTABanner'

const categories: ProjectCategory[] = ['Alle', 'Badkamer', 'Keuken', 'Stucwerk', 'Tegelwerk', 'Renovatie']

export default function ProjectenPage() {
  const [active, setActive] = useState<ProjectCategory>('Alle')

  const filtered =
    active === 'Alle' ? PROJECTS : PROJECTS.filter(p => p.category === active)

  return (
    <main className="pt-20">

      {/* ── Hero ────────────────────────────────────────────────────── */}
      <section className="relative h-64 sm:h-80 flex items-end overflow-hidden bg-navy-900">
        <Image
          src="https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=1600&q=80"
          alt="Portfolio Bekklusbedrijf Renovatie"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-40"
        />
        <div className="relative z-10 container-custom pb-12">
          <span className="text-gold-400 text-xs font-bold uppercase tracking-widest">Portfolio</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mt-2">
            Onze <span className="text-gradient-gold">Projecten</span>
          </h1>
          <p className="text-white/65 mt-3">
            Een selectie van recent uitgevoerde renovatieprojecten in Zuid-Holland.
          </p>
        </div>
      </section>

      {/* ── Projects ────────────────────────────────────────────────── */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">

          <SectionTitle
            label="Ons werk"
            title="Bekijk onze realisaties"
            highlight="realisaties"
            subtitle="Van luxe badkamers tot complete woningrenovaties – elk project met vakmanschap en aandacht voor detail."
            className="mb-10"
          />

          {/* Filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                  active === cat
                    ? 'bg-navy-900 text-white shadow-navy'
                    : 'bg-white text-navy-900/70 hover:bg-navy-900 hover:text-white border border-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="relative rounded-2xl overflow-hidden h-72 group shadow-card cursor-pointer"
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width:640px) 100vw,(max-width:1024px) 50vw,33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />

                {/* Always visible gradient */}
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-navy-900/90 to-transparent" />

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-navy-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Category badge */}
                <div className="absolute top-3 left-3 bg-gold-500 text-navy-900 text-xs font-bold px-2.5 py-1 rounded-full">
                  {project.category}
                </div>

                {/* Info */}
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <p className="text-white/70 text-xs mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {project.description}
                  </p>
                  <div className="flex items-center gap-1 text-gold-300 text-xs mt-1.5">
                    <MapPin className="w-3 h-3" />
                    {project.location}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-20 text-navy-900/50">
              Geen projecten gevonden in deze categorie.
            </div>
          )}
        </div>
      </section>

      {/* ── Video's ─────────────────────────────────────────────────── */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-10"
          >
            <span className="text-gold-500 text-xs font-bold uppercase tracking-widest">Bekijk ons werk</span>
            <h2 className="text-2xl sm:text-3xl font-black text-navy-900 mt-2">
              Video&apos;s van onze <span className="text-gradient-gold">Renovaties</span>
            </h2>
            <p className="text-navy-900/60 mt-3 max-w-xl">
              Zie hoe wij een volledige badkamerrenovatie uitvoeren – van begin tot het prachtige eindresultaat.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { src: '/media/video-badkamer.mp4', label: 'Badkamerrenovatie' },
              { src: '/media/video-renovatie.mp4', label: 'Renovatieproject' },
            ].map((video, i) => (
              <motion.div
                key={video.src}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="rounded-2xl overflow-hidden shadow-card bg-navy-900"
              >
                <video
                  src={video.src}
                  controls
                  playsInline
                  className="w-full aspect-video object-cover"
                  preload="metadata"
                />
                <div className="px-4 py-3">
                  <span className="text-gold-400 text-xs font-bold uppercase tracking-widest">{video.label}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </main>
  )
}
