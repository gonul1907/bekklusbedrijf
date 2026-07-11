'use client'

import { motion } from 'framer-motion'
import { Phone } from 'lucide-react'
import { COMPANY } from '@/lib/constants'

/** Floating call button – visible only on mobile screens. */
export default function PhoneButton() {
  return (
    <motion.a
      href={`tel:${COMPANY.phone}`}
      aria-label={`Bel ${COMPANY.phoneDisplay}`}
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 2.2, type: 'spring', stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-4 right-4 z-40 w-14 h-14 rounded-full bg-gold-500 shadow-gold flex items-center justify-center sm:hidden"
    >
      <Phone className="w-6 h-6 text-navy-900" />
    </motion.a>
  )
}
