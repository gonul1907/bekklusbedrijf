import { Phone, Mail, MapPin, Clock } from 'lucide-react'
import { COMPANY, SERVICE_AREAS } from '@/lib/constants'

export default function ContactInfo() {
  return (
    <div className="space-y-8">
      {/* Intro */}
      <div>
        <h2 className="text-2xl font-bold text-navy-900 mb-3">Direct contact</h2>
        <p className="text-navy-900/60 text-sm leading-relaxed">
          Heeft u een vraag of wilt u een offerte aanvragen? Neem gerust contact met ons op.
          Wij reageren altijd snel en helpen u graag verder.
        </p>
      </div>

      {/* Contact cards */}
      <div className="space-y-4">
        {[
          {
            icon: Phone,
            label: 'Telefoon',
            value: COMPANY.phoneDisplay,
            href: `tel:${COMPANY.phone}`,
            sub: 'Bel ons direct voor snelle hulp',
          },
          {
            icon: Mail,
            label: 'E-mail',
            value: COMPANY.email,
            href: `mailto:${COMPANY.email}`,
            sub: 'Reactie binnen 24–48 uur',
          },
          {
            icon: MapPin,
            label: 'Vestigingsplaats',
            value: COMPANY.location,
            href: undefined,
            sub: 'Geen bezoekadres – wij komen naar u toe',
          },
          {
            icon: Clock,
            label: 'Openingstijden',
            value: 'Ma – Vr: 08:00 – 18:00',
            href: undefined,
            sub: 'Buiten kantooruren? Stuur een WhatsApp',
          },
        ].map(({ icon: Icon, label, value, href, sub }) => (
          <div
            key={label}
            className="flex items-start gap-4 p-5 bg-white rounded-2xl border border-gray-100 shadow-card"
          >
            <div className="w-11 h-11 rounded-xl bg-gold-500/10 flex items-center justify-center shrink-0">
              <Icon className="w-5 h-5 text-gold-600" />
            </div>
            <div>
              <p className="text-xs font-bold text-navy-900/50 uppercase tracking-wider mb-0.5">{label}</p>
              {href ? (
                <a href={href} className="text-navy-900 font-semibold text-sm hover:text-gold-600 transition-colors break-all">
                  {value}
                </a>
              ) : (
                <p className="text-navy-900 font-semibold text-sm">{value}</p>
              )}
              <p className="text-navy-900/40 text-xs mt-0.5">{sub}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Service areas */}
      <div className="p-5 bg-navy-900 rounded-2xl">
        <h3 className="text-white font-bold text-sm mb-3 flex items-center gap-2">
          <MapPin className="w-4 h-4 text-gold-400" />
          Ons werkgebied
        </h3>
        <div className="flex flex-wrap gap-2">
          {SERVICE_AREAS.filter(a => !a.startsWith('en ')).map(area => (
            <span
              key={area}
              className="text-xs bg-white/10 text-white/80 px-2.5 py-1 rounded-full"
            >
              {area}
            </span>
          ))}
        </div>
        <p className="text-white/40 text-xs mt-3">en overige regio Zuid-Holland</p>
      </div>
    </div>
  )
}
