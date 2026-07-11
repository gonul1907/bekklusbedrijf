'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Cookie, X, Check } from 'lucide-react'

const STORAGE_KEY = 'bekk_cookie_consent'

export default function CookieBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) {
      // Show after 1.5s so it doesn't interfere with first paint
      const timer = setTimeout(() => setVisible(true), 1500)
      return () => clearTimeout(timer)
    }
  }, [])

  const accept = () => {
    localStorage.setItem(STORAGE_KEY, 'accepted')
    setVisible(false)
  }

  const decline = () => {
    localStorage.setItem(STORAGE_KEY, 'declined')
    setVisible(false)
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 80 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="fixed bottom-4 left-4 right-4 sm:left-6 sm:right-6 md:left-auto md:right-6 md:max-w-md z-[9999]"
        >
          <div className="bg-navy-900 rounded-2xl shadow-navy p-5 border border-white/10">
            <div className="flex items-start gap-3 mb-4">
              <div className="w-9 h-9 rounded-lg bg-gold-500/20 flex items-center justify-center shrink-0">
                <Cookie className="w-5 h-5 text-gold-500" />
              </div>
              <div>
                <h3 className="text-white font-semibold text-sm mb-1">Wij gebruiken cookies</h3>
                <p className="text-white/60 text-xs leading-relaxed">
                  Wij gebruiken cookies om uw ervaring te verbeteren en onze website te
                  analyseren. Lees meer in ons{' '}
                  <a href="/privacy" className="text-gold-400 hover:text-gold-300 underline">
                    privacybeleid
                  </a>
                  .
                </p>
              </div>
              <button
                onClick={decline}
                className="text-white/40 hover:text-white transition-colors shrink-0"
                aria-label="Sluiten"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex gap-2">
              <button
                onClick={decline}
                className="flex-1 py-2.5 border border-white/20 text-white/70 hover:text-white text-xs font-medium rounded-lg transition-colors"
              >
                Weigeren
              </button>
              <button
                onClick={accept}
                className="flex-1 py-2.5 bg-gold-500 hover:bg-gold-400 text-navy-900 text-xs font-bold rounded-lg transition-colors flex items-center justify-center gap-1.5"
              >
                <Check className="w-3.5 h-3.5" />
                Accepteren
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
