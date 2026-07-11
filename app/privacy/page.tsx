import type { Metadata } from 'next'
import Link from 'next/link'
import { COMPANY } from '@/lib/constants'

export const metadata: Metadata = {
  title:       'Privacybeleid – Bekklusbedrijf Renovatie',
  description: 'Lees ons privacybeleid om te begrijpen hoe Bekklusbedrijf Renovatie omgaat met uw persoonsgegevens.',
  robots:      { index: false, follow: false },
}

const updated = '1 januari 2025'

export default function PrivacyPage() {
  return (
    <main className="pt-28 pb-20 min-h-screen bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">

        {/* Breadcrumb */}
        <nav className="text-xs text-navy-900/40 mb-8">
          <Link href="/" className="hover:text-navy-900">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-navy-900">Privacybeleid</span>
        </nav>

        <span className="text-gold-600 text-xs font-bold uppercase tracking-widest">Juridisch</span>
        <h1 className="text-3xl sm:text-4xl font-black text-navy-900 mt-2 mb-3">Privacybeleid</h1>
        <p className="text-navy-900/50 text-sm mb-10">Laatste update: {updated}</p>

        <div className="prose prose-sm sm:prose max-w-none prose-headings:font-bold prose-headings:text-navy-900 prose-p:text-navy-900/70 prose-li:text-navy-900/70 prose-a:text-gold-600">

          <h2>1. Wie zijn wij?</h2>
          <p>
            <strong>{COMPANY.name}</strong> is gevestigd te {COMPANY.location}, Nederland.
            KvK-nummer: {COMPANY.kvk}. E-mail:{' '}
            <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>.
          </p>

          <h2>2. Welke gegevens verzamelen wij?</h2>
          <p>Via ons contactformulier en telefonisch contact kunnen wij de volgende persoonsgegevens ontvangen:</p>
          <ul>
            <li>Naam</li>
            <li>Telefoonnummer</li>
            <li>E-mailadres</li>
            <li>Omschrijving van uw vraag of project</li>
          </ul>

          <h2>3. Waarvoor gebruiken wij uw gegevens?</h2>
          <p>Wij gebruiken uw gegevens uitsluitend voor:</p>
          <ul>
            <li>Het beantwoorden van uw vraag of offerteverzoek</li>
            <li>Het plannen en uitvoeren van werkzaamheden</li>
            <li>Facturatie indien van toepassing</li>
          </ul>
          <p>
            Wij verkopen uw gegevens <strong>nooit</strong> aan derden en gebruiken ze niet voor
            marketingdoeleinden zonder uw expliciete toestemming.
          </p>

          <h2>4. Beveiliging</h2>
          <p>
            Wij nemen passende technische en organisatorische maatregelen om uw gegevens te beschermen
            tegen ongeautoriseerde toegang, verlies of misbruik.
          </p>

          <h2>5. Bewaartermijn</h2>
          <p>
            Uw gegevens worden niet langer bewaard dan noodzakelijk voor de doeleinden waarvoor zij zijn
            verzameld, of zolang als wettelijk vereist (bijv. fiscale bewaarplicht: 7 jaar).
          </p>

          <h2>6. Uw rechten</h2>
          <p>Op grond van de AVG heeft u het recht op:</p>
          <ul>
            <li>Inzage in uw persoonsgegevens</li>
            <li>Rectificatie van onjuiste gegevens</li>
            <li>Verwijdering van uw gegevens (&apos;recht op vergetelheid&apos;)</li>
            <li>Beperking van de verwerking</li>
            <li>Bezwaar maken tegen de verwerking</li>
          </ul>
          <p>
            U kunt uw verzoek indienen via{' '}
            <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>. Wij reageren binnen 30 dagen.
          </p>

          <h2>7. Cookies</h2>
          <p>
            Wij gebruiken functionele cookies om de website correct te laten werken. Analytische cookies
            worden alleen geplaatst na uw toestemming via ons cookiebanner.
          </p>

          <h2>8. Contact en klachten</h2>
          <p>
            Heeft u vragen over dit privacybeleid? Neem contact op via{' '}
            <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>. U heeft ook het recht een klacht
            in te dienen bij de Autoriteit Persoonsgegevens (autoriteitpersoonsgegevens.nl).
          </p>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-100 flex gap-4 flex-wrap">
          <Link href="/" className="text-sm text-gold-600 hover:text-gold-500 font-semibold">← Terug naar home</Link>
          <Link href="/algemene-voorwaarden" className="text-sm text-navy-900/50 hover:text-navy-900">Algemene Voorwaarden</Link>
        </div>
      </div>
    </main>
  )
}
