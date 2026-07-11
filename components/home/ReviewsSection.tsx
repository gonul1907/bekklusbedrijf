'use client'

import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'
import { REVIEWS } from '@/lib/constants'
import SectionTitle from '@/components/ui/SectionTitle'

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${i < rating ? 'fill-gold-500 text-gold-500' : 'text-gray-200'}`}
        />
      ))}
    </div>
  )
}

function ReviewCard({ review, index }: { review: typeof REVIEWS[number]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-white rounded-2xl shadow-card p-6 border border-gray-100 card-hover flex flex-col gap-4"
    >
      {/* Quote icon */}
      <div className="w-10 h-10 rounded-xl bg-gold-500/10 flex items-center justify-center">
        <Quote className="w-5 h-5 text-gold-500" />
      </div>

      {/* Stars */}
      <StarRating rating={review.rating} />

      {/* Text */}
      <p className="text-navy-900/70 text-sm leading-relaxed flex-1 italic">
        &ldquo;{review.text}&rdquo;
      </p>

      {/* Author */}
      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
        <div>
          <div className="font-bold text-navy-900 text-sm">{review.name}</div>
          <div className="text-navy-900/50 text-xs">{review.location} · {review.service}</div>
        </div>
        <div className="text-gold-600 text-xs font-medium bg-gold-500/10 px-2.5 py-1 rounded-full">
          {review.date}
        </div>
      </div>
    </motion.div>
  )
}

export default function ReviewsSection() {
  const avgRating = (REVIEWS.reduce((s, r) => s + r.rating, 0) / REVIEWS.length).toFixed(1)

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
            label="Wat klanten zeggen"
            title="Beoordelingen"
            highlight="Beoordelingen"
            subtitle="Onze klanten zijn onze beste ambassadeurs. Lees wat zij over onze werkzaamheden zeggen."
          />

          {/* Average score */}
          <div className="flex items-center justify-center gap-3 mt-6">
            <div className="text-4xl font-black text-navy-900">{avgRating}</div>
            <div>
              <div className="flex gap-0.5 mb-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-gold-500 text-gold-500" />
                ))}
              </div>
              <div className="text-navy-900/50 text-xs">{REVIEWS.length} beoordelingen</div>
            </div>
          </div>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {REVIEWS.map((r, i) => (
            <ReviewCard key={r.id} review={r} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
