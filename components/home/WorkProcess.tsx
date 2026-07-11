'use client'

import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import { WORK_STEPS } from '@/lib/constants'
import SectionTitle from '@/components/ui/SectionTitle'

export default function WorkProcess() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 lg:mb-20"
        >
          <SectionTitle
            label="Hoe werken wij"
            title="Onze Werkwijze"
            highlight="Werkwijze"
            subtitle="Van eerste contact tot perfecte oplevering – een helder en transparant proces in 5 eenvoudige stappen."
          />
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line – desktop */}
          <div
            aria-hidden
            className="hidden lg:block absolute top-10 left-[calc(10%+2rem)] right-[calc(10%+2rem)] h-0.5 bg-gradient-to-r from-gold-500/20 via-gold-500 to-gold-500/20"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-4">
            {WORK_STEPS.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="flex flex-col items-center text-center lg:relative"
              >
                {/* Step circle */}
                <div className="relative z-10 w-20 h-20 rounded-full bg-navy-900 border-4 border-gold-500 flex flex-col items-center justify-center mb-5 shadow-navy group-hover:border-gold-400 transition-colors">
                  <span className="text-gold-400 text-xs font-bold uppercase tracking-widest leading-none mb-0.5">
                    Stap
                  </span>
                  <span className="text-white text-2xl font-black leading-none">
                    {step.step}
                  </span>
                </div>

                {/* Arrow for mobile */}
                {i < WORK_STEPS.length - 1 && (
                  <div aria-hidden className="lg:hidden text-gold-500 text-2xl mb-2 leading-none">↓</div>
                )}

                <h3 className="text-navy-900 font-bold text-base mb-2">{step.title}</h3>
                <p className="text-navy-900/60 text-sm leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-14 lg:mt-20 flex items-center justify-center gap-3 flex-wrap"
        >
          <CheckCircle2 className="w-5 h-5 text-gold-500 shrink-0" />
          <p className="text-navy-900/70 text-sm">
            Klaar om te beginnen?{' '}
            <a href="/contact" className="text-gold-600 font-semibold hover:text-gold-500 underline underline-offset-2">
              Vraag vandaag nog een gratis offerte aan.
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  )
}
