'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Phone } from 'lucide-react'
import { COMPANY } from '@/lib/constants'

export default function CTABanner() {
  return (
    <section className="section-padding bg-gradient-to-br from-navy-900 via-navy-950 to-navy-900 relative overflow-hidden">
      {/* Decorative circles */}
      <div aria-hidden className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-gold-500/10 blur-3xl" />
      <div aria-hidden className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-gold-500/8 blur-3xl" />
      <div aria-hidden className="absolute inset-0 bg-dots opacity-10" />

      <div className="container-custom relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          {/* Badge */}
          <span className="inline-flex items-center gap-2 text-gold-400 text-xs font-bold uppercase tracking-widest mb-6">
            <span className="w-8 h-px bg-gold-500" />
            Gratis en vrijblijvend
            <span className="w-8 h-px bg-gold-500" />
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight mb-5">
            Klaar voor uw{' '}
            <span className="text-gradient-gold">droomrenovatie?</span>
          </h2>

          <p className="text-white/65 text-base sm:text-lg max-w-xl mx-auto mb-10 leading-relaxed">
            Neem vandaag contact op voor een gratis inspectie en vrijblijvende offerte.
            Wij reageren snel en werken door heel Zuid-Holland.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="group flex items-center gap-3 px-8 py-4 bg-gold-500 text-navy-900 font-black text-base rounded-xl hover:bg-gold-400 transition-all duration-300 shadow-gold w-full sm:w-auto justify-center"
            >
              Vraag Gratis Offerte Aan
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href={`tel:${COMPANY.phone}`}
              className="flex items-center gap-3 px-8 py-4 border-2 border-white/25 text-white font-semibold text-base rounded-xl hover:border-gold-400 hover:bg-white/5 transition-all duration-300 w-full sm:w-auto justify-center"
            >
              <Phone className="w-5 h-5 text-gold-400" />
              {COMPANY.phoneDisplay}
            </a>
          </div>

          {/* Trust row */}
          <div className="mt-10 flex flex-wrap justify-center gap-6 text-white/40 text-xs">
            {['Geen verplichtingen', 'Binnen 48u reactie', 'Heel Zuid-Holland', 'Gecertificeerde vaklieden'].map(t => (
              <span key={t} className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-gold-500" />
                {t}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
