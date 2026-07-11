import Link from 'next/link'
import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin } from 'lucide-react'
import { COMPANY, SERVICE_AREAS, SERVICES } from '@/lib/constants'

const quickLinks = [
  { href: '/',                  label: 'Home'                    },
  { href: '/over-ons',          label: 'Over Ons'                },
  { href: '/diensten',          label: 'Diensten'                },
  { href: '/projecten',         label: 'Projecten'               },
  { href: '/contact',           label: 'Contact'                 },
  { href: '/privacy',           label: 'Privacybeleid'           },
  { href: '/algemene-voorwaarden', label: 'Algemene Voorwaarden' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-navy-950 text-white">
      {/* ── Main footer content ─────────────────────────────────────── */}
      <div className="container-custom py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">

          {/* Col 1 – Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-3 mb-6">
              <div className="w-11 h-11 rounded-xl bg-gold-500 flex items-center justify-center font-black text-navy-900 text-2xl">
                B
              </div>
              <div>
                <div className="font-bold text-white text-base">Bekklusbedrijf</div>
                <div className="text-gold-500 text-xs font-semibold tracking-widest uppercase">Renovatie</div>
              </div>
            </Link>

            <p className="text-white/60 text-sm leading-relaxed mb-6">
              Specialist in complete badkamerrenovaties, stucwerk, tegelwerk en
              loodgieterswerk in Schiedam en heel Zuid-Holland.
            </p>

            {/* Social icons – placeholder hrefs */}
            <div className="flex gap-3">
              {[
                { Icon: Facebook,  label: 'Facebook'  },
                { Icon: Instagram, label: 'Instagram' },
                { Icon: Linkedin,  label: 'LinkedIn'  },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-white/5 hover:bg-gold-500/20 hover:text-gold-500 flex items-center justify-center transition-colors text-white/50"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Col 2 – Quick links */}
          <div>
            <h3 className="font-bold text-white mb-5 flex items-center gap-2">
              <span className="w-6 h-0.5 bg-gold-500 inline-block" />
              Snelle Links
            </h3>
            <ul className="space-y-2.5">
              {quickLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-white/60 hover:text-gold-400 text-sm transition-colors flex items-center gap-1.5"
                  >
                    <span className="text-gold-500 text-xs">›</span>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 – Services */}
          <div>
            <h3 className="font-bold text-white mb-5 flex items-center gap-2">
              <span className="w-6 h-0.5 bg-gold-500 inline-block" />
              Onze Diensten
            </h3>
            <ul className="space-y-2.5">
              {SERVICES.slice(0, 7).map((s) => (
                <li key={s.id}>
                  <Link
                    href={`/diensten#${s.slug}`}
                    className="text-white/60 hover:text-gold-400 text-sm transition-colors flex items-center gap-1.5"
                  >
                    <span className="text-gold-500 text-xs">›</span>
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 – Contact */}
          <div>
            <h3 className="font-bold text-white mb-5 flex items-center gap-2">
              <span className="w-6 h-0.5 bg-gold-500 inline-block" />
              Contact
            </h3>
            <ul className="space-y-4">
              <li>
                <a
                  href={`tel:${COMPANY.phone}`}
                  className="flex items-start gap-3 text-white/60 hover:text-white text-sm transition-colors group"
                >
                  <Phone className="w-4 h-4 mt-0.5 text-gold-500 shrink-0" />
                  <span>{COMPANY.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="flex items-start gap-3 text-white/60 hover:text-white text-sm transition-colors break-all"
                >
                  <Mail className="w-4 h-4 mt-0.5 text-gold-500 shrink-0" />
                  <span>{COMPANY.email}</span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-white/60 text-sm">
                  <MapPin className="w-4 h-4 mt-0.5 text-gold-500 shrink-0" />
                  <div>
                    <div>{COMPANY.location}</div>
                    <div className="text-white/40 text-xs mt-0.5">Werkgebied: heel Zuid-Holland</div>
                  </div>
                </div>
              </li>
            </ul>

            {/* Working areas */}
            <div className="mt-6">
              <p className="text-white/40 text-xs font-medium uppercase tracking-wider mb-2">Werkgebied</p>
              <p className="text-white/50 text-xs leading-relaxed">
                {SERVICE_AREAS.slice(0, -1).join(' · ')}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ── Bottom bar ──────────────────────────────────────────────── */}
      <div className="border-t border-white/10">
        <div className="container-custom py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/40">
          <span>
            © {year} {COMPANY.name}. Alle rechten voorbehouden.
          </span>
          <span>
            KvK: {COMPANY.kvk}
          </span>
          <div className="flex gap-4">
            <Link href="/privacy"                className="hover:text-white transition-colors">Privacybeleid</Link>
            <Link href="/algemene-voorwaarden"   className="hover:text-white transition-colors">Algemene Voorwaarden</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
