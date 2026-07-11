'use client'

import { motion } from 'framer-motion'
import { useCounter } from '@/hooks/useCounter'
import { STATS } from '@/lib/constants'

function StatItem({ value, label, suffix, prefix, index }: {
  value: number; label: string; suffix: string; prefix?: string; index: number
}) {
  const { count, ref } = useCounter(value, 2000)

  return (
    <motion.div
      ref={ref as React.RefObject<HTMLDivElement>}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="text-center group"
    >
      <div className="text-5xl sm:text-6xl font-black text-navy-900 mb-2 leading-none">
        <span className="text-gradient-gold">
          {prefix}{count}{suffix}
        </span>
      </div>
      <div className="text-navy-900/60 text-sm font-medium uppercase tracking-wider">{label}</div>
    </motion.div>
  )
}

export default function StatsSection() {
  return (
    <section className="bg-white border-b border-gray-100 py-12 lg:py-16">
      <div className="container-custom">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 divide-x-0 lg:divide-x divide-gray-100">
          {STATS.map((s, i) => (
            <StatItem key={s.label} {...s} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
