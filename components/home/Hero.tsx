'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Phone, ChevronDown, Star } from 'lucide-react'
import { COMPANY } from '@/lib/constants'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">

      {/* ── Background image ─────────────────────────────────────────── */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=1920&q=80"
          alt="Luxe badkamer renovatie door Bekklusbedrijf Renovatie"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-navy-900/80 via-navy-900/65 to-navy-900/85" />
        {/* Subtle dot pattern */}
        <div className="absolute inset-0 bg-dots opacity-20" />
      </div>

      {/* ── Hero content ─────────────────────────────────────────────── */}
      <div className="relative z-10 container-custom text-center pt-20">

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 bg-gold-500/20 border border-gold-500/40 text-gold-400 text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-8"
        >
          <Star className="w-3.5 h-3.5 fill-gold-400" />
          Schiedam · Rotterdam · Zuid-Holland
          <Star className="w-3.5 h-3.5 fill-gold-400" />
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-4xl sm:text-5xl lg:text-7xl font-black text-white leading-[1.08] mb-6"
        >
          Professionele{' '}
          <span className="text-gradient-gold">Renovaties</span>
          <br />
          &amp; Badkamer
          <span className="text-gradient-gold">renovaties</span>
        </motion.h1>

        {/* Sub-headline */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-lg sm:text-xl text-white/75 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Vakmanschap, kwaliteit en een perfecte afwerking voor iedere woning.{' '}
          <span className="text-gold-300 font-medium">Gratis inspectie en offerte aan huis.</span>
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <Link
            href="/contact"
            className="group flex items-center gap-3 px-8 py-4 bg-gold-500 text-navy-900 font-black text-base rounded-xl hover:bg-gold-400 transition-all duration-300 shadow-gold w-full sm:w-auto justify-center"
          >
            Vraag Offerte Aan
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <a
            href={`tel:${COMPANY.phone}`}
            className="flex items-center gap-3 px-8 py-4 border-2 border-white/30 text-white font-semibold text-base rounded-xl hover:border-gold-400 hover:bg-white/10 transition-all duration-300 w-full sm:w-auto justify-center"
          >
            <Phone className="w-5 h-5 text-gold-400" />
            Bel Direct
          </a>
        </motion.div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="flex flex-wrap justify-center gap-6 text-white/50 text-xs font-medium"
        >
          {['✔ Gratis offerte', '✔ Meer dan 150 projecten', '✔ 6+ jaar ervaring', '✔ Heel Zuid-Holland'].map((t) => (
            <span key={t} className="flex items-center gap-1">{t}</span>
          ))}
        </motion.div>
      </div>

      {/* ── Scroll indicator ─────────────────────────────────────────── */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
      >
        <ChevronDown className="w-8 h-8 text-white/30" />
      </motion.div>
    </section>
  )
}
