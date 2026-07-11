'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import {
  Award, ShieldCheck, Tag, Star, Zap, Gift, Sparkles, Lightbulb,
  LucideIcon,
} from 'lucide-react'
import { WHY_ITEMS } from '@/lib/constants'
import SectionTitle from '@/components/ui/SectionTitle'

const iconMap: Record<string, LucideIcon> = {
  Award, ShieldCheck, Tag, Star, Zap, Gift, Sparkles, Lightbulb,
}

export default function WhyUsSection() {
  return (
    <section className="section-padding bg-navy-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-dots opacity-10" />
      <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-gold-500/5 blur-3xl" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-gold-500/5 blur-3xl" />

      <div className="container-custom relative z-10">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 lg:items-center">

          {/* ── Left: text + image ──────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <SectionTitle
              label="Waarom ons kiezen"
              title="Vakmanschap & Kwaliteit"
              highlight="Kwaliteit"
              subtitle="Bekklusbedrijf Renovatie staat voor betrouwbaar vakmanschap, hoogwaardige materialen en een perfecte afwerking. Elke klant verdient het beste resultaat."
              centered={false}
              light
            />

            {/* About image */}
            <div className="relative mt-10 rounded-2xl overflow-hidden h-64 lg:h-80">
              <Image
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80"
                alt="Bekklusbedrijf Renovatie – vakmanschap"
                fill
                sizes="(max-width:1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-navy-900/30" />

              {/* Floating badge */}
              <div className="absolute bottom-4 left-4 bg-gold-500 text-navy-900 font-bold px-4 py-2 rounded-xl text-sm shadow-gold">
                6+ Jaar Ervaring
              </div>
            </div>
          </motion.div>

          {/* ── Right: feature grid ─────────────────────────────────── */}
          <div className="mt-12 lg:mt-0 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {WHY_ITEMS.map((item, i) => {
              const Icon = iconMap[item.icon] ?? Award
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: i * 0.08 }}
                  className="flex items-start gap-4 p-5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-gold-500/30 transition-all duration-300 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-gold-500/20 group-hover:bg-gold-500/30 flex items-center justify-center shrink-0 transition-colors">
                    <Icon className="w-5 h-5 text-gold-400" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold text-sm mb-0.5">{item.title}</h3>
                    <p className="text-white/50 text-xs leading-relaxed">{item.description}</p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
