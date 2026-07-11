'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Phone } from 'lucide-react'
import { COMPANY } from '@/lib/constants'

const navLinks = [
  { href: '/',                   label: 'Home'      },
  { href: '/over-ons',           label: 'Over Ons'  },
  { href: '/diensten',           label: 'Diensten'  },
  { href: '/projecten',          label: 'Projecten' },
  { href: '/contact',            label: 'Contact'   },
]

export default function Navbar() {
  const [scrolled,    setScrolled]    = useState(false)
  const [mobileOpen,  setMobileOpen]  = useState(false)
  const pathname = usePathname()

  // Close mobile menu when route changes
  useEffect(() => { setMobileOpen(false) }, [pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-navy-900/97 backdrop-blur-md shadow-navy'
          : 'bg-navy-900/90 backdrop-blur-sm'
      }`}
    >
      <nav className="container-custom">
        <div className="flex items-center justify-between h-16 lg:h-20">

          {/* ── Logo ─────────────────────────────────────────────────────── */}
          <Link href="/" className="flex items-center gap-3 shrink-0">
            <div className="w-10 h-10 rounded-lg bg-gold-500 flex items-center justify-center font-black text-navy-900 text-xl leading-none select-none">
              B
            </div>
            <div className="leading-tight">
              <div className="text-white font-bold text-sm tracking-wide">Bekklusbedrijf</div>
              <div className="text-gold-500 text-xs font-semibold tracking-widest uppercase">Renovatie</div>
            </div>
          </Link>

          {/* ── Desktop nav ───────────────────────────────────────────────── */}
          <ul className="hidden lg:flex items-center gap-8">
            {navLinks.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className={`relative text-sm font-medium transition-colors duration-200 group ${
                    pathname === href ? 'text-gold-500' : 'text-white/80 hover:text-white'
                  }`}
                >
                  {label}
                  <span
                    className={`absolute -bottom-1 left-0 h-0.5 bg-gold-500 transition-all duration-300 ${
                      pathname === href ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </Link>
              </li>
            ))}
          </ul>

          {/* ── Desktop CTA ───────────────────────────────────────────────── */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href={`tel:${COMPANY.phone}`}
              className="flex items-center gap-2 text-white/70 hover:text-white text-sm font-medium transition-colors"
            >
              <Phone className="w-4 h-4 text-gold-500" />
              {COMPANY.phoneDisplay}
            </a>
            <Link
              href="/contact"
              className="px-5 py-2.5 bg-gold-500 text-navy-900 text-sm font-bold rounded-lg hover:bg-gold-400 transition-colors duration-200 shadow-gold"
            >
              Gratis Offerte
            </Link>
          </div>

          {/* ── Mobile menu toggle ────────────────────────────────────────── */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 text-white rounded-lg"
            aria-label={mobileOpen ? 'Menu sluiten' : 'Menu openen'}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* ── Mobile menu ───────────────────────────────────────────────────── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="lg:hidden overflow-hidden border-t border-white/10 bg-navy-950"
          >
            <div className="container-custom py-5 flex flex-col gap-2">
              {navLinks.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className={`py-3 px-2 text-base font-medium rounded-lg transition-colors ${
                    pathname === href
                      ? 'text-gold-500 bg-gold-500/10'
                      : 'text-white/80 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {label}
                </Link>
              ))}

              <div className="mt-3 pt-4 border-t border-white/10 flex flex-col gap-3">
                <a
                  href={`tel:${COMPANY.phone}`}
                  className="flex items-center gap-3 text-white/70 text-base py-2"
                >
                  <Phone className="w-4 h-4 text-gold-500" />
                  {COMPANY.phoneDisplay}
                </a>
                <Link
                  href="/contact"
                  className="w-full text-center py-3.5 bg-gold-500 text-navy-900 font-bold rounded-xl"
                >
                  Gratis Offerte Aanvragen
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
