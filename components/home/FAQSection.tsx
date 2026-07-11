'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'
import { FAQ_ITEMS } from '@/lib/constants'
import SectionTitle from '@/components/ui/SectionTitle'

function FAQItem({ item, isOpen, onToggle }: {
  item: typeof FAQ_ITEMS[number]
  isOpen: boolean
  onToggle: () => void
}) {
  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden bg-white shadow-card">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left hover:bg-gray-50 transition-colors"
        aria-expanded={isOpen}
      >
        <span className="font-semibold text-navy-900 text-sm sm:text-base leading-snug pr-4">
          {item.question}
        </span>
        <span className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-300 ${
          isOpen ? 'bg-gold-500 text-navy-900' : 'bg-gray-100 text-navy-900/50'
        }`}>
          {isOpen
            ? <Minus className="w-4 h-4" />
            : <Plus className="w-4 h-4" />
          }
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            <div className="px-6 pb-5 border-t border-gray-100">
              <p className="text-navy-900/65 text-sm leading-relaxed pt-4">
                {item.answer}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function FAQSection() {
  const [openId, setOpenId] = useState<string | null>('1')

  const toggle = (id: string) => setOpenId(openId === id ? null : id)

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="lg:grid lg:grid-cols-[1fr_2fr] lg:gap-16 lg:items-start">

          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12 lg:mb-0"
          >
            <SectionTitle
              label="Veelgestelde vragen"
              title="Heeft u vragen?"
              highlight="vragen?"
              subtitle="Hieronder vindt u antwoorden op de meest gestelde vragen over onze werkzaamheden en werkwijze."
              centered={false}
            />

            <div className="mt-8 p-5 rounded-2xl bg-navy-900 text-white">
              <p className="font-semibold text-sm mb-1">Staat uw vraag er niet bij?</p>
              <p className="text-white/60 text-xs mb-4">Neem dan direct contact met ons op. Wij helpen u graag!</p>
              <a
                href="/contact"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-gold-500 text-navy-900 font-bold text-sm rounded-lg hover:bg-gold-400 transition-colors"
              >
                Neem contact op
              </a>
            </div>
          </motion.div>

          {/* FAQ list */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-3"
          >
            {FAQ_ITEMS.map((item) => (
              <FAQItem
                key={item.id}
                item={item}
                isOpen={openId === item.id}
                onToggle={() => toggle(item.id)}
              />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
