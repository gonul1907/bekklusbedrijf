'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, MapPin } from 'lucide-react'
import { PROJECTS } from '@/lib/constants'
import type { ProjectCategory } from '@/types'
import SectionTitle from '@/components/ui/SectionTitle'

const categories: ProjectCategory[] = ['Alle', 'Badkamer', 'Keuken', 'Stucwerk', 'Tegelwerk', 'Renovatie']

export default function ProjectsPreview() {
  const [active, setActive] = useState<ProjectCategory>('Alle')

  const filtered = active === 'Alle'
    ? PROJECTS.slice(0, 6)
    : PROJECTS.filter(p => p.category === active).slice(0, 6)

  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <SectionTitle
            label="Ons werk"
            title="Recente Projecten"
            highlight="Projecten"
            subtitle="Een greep uit onze portfolio van succesvolle renovaties door heel Zuid-Holland."
          />
        </motion.div>

        {/* Filter tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                active === cat
                  ? 'bg-navy-900 text-white shadow-navy'
                  : 'bg-white text-navy-900/70 hover:bg-navy-900 hover:text-white border border-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Project grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project, i) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="relative rounded-2xl overflow-hidden h-64 group cursor-pointer shadow-card"
            >
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width:640px) 100vw,(max-width:1024px) 50vw,33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-navy-900/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Category badge */}
              <div className="absolute top-3 left-3 bg-gold-500 text-navy-900 text-xs font-bold px-2.5 py-1 rounded-full">
                {project.category}
              </div>

              {/* Info on hover */}
              <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                <h3 className="text-white font-bold text-base leading-snug mb-1">{project.title}</h3>
                <p className="text-white/80 text-xs mb-2">{project.description}</p>
                <div className="flex items-center gap-1 text-gold-300 text-xs">
                  <MapPin className="w-3 h-3" />
                  {project.location}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Link to full portfolio */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mt-12"
        >
          <Link
            href="/projecten"
            className="inline-flex items-center gap-2 px-7 py-3.5 border-2 border-navy-900 text-navy-900 font-semibold rounded-xl hover:bg-navy-900 hover:text-white transition-all duration-300"
          >
            Alle projecten bekijken
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
