import type { Metadata } from 'next'
import Link from 'next/link'
import { COMPANY } from '@/lib/constants'

export const metadata: Metadata = {
  title:       'Algemene Voorwaarden – Bekklusbedrijf Renovatie',
  description: 'Lees de algemene voorwaarden van Bekklusbedrijf Renovatie.',
  robots:      { index: false, follow: false },
}

const updated = '1 januari 2025'

export default function AlgemeneVoorwaardenPage() {
  return (
    <main className="pt-28 pb-20 min-h-screen bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">

        <nav className="text-xs text-navy-900/40 mb-8">
          <Link href="/" className="hover:text-navy-900">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-navy-900">Algemene Voorwaarden</span>
        </nav>

        <span className="text-gold-600 text-xs font-bold uppercase tracking-widest">Juridisch</span>
        <h1 className="text-3xl sm:text-4xl font-black text-navy-900 mt-2 mb-3">Algemene Voorwaarden</h1>
        <p className="text-navy-900/50 text-sm mb-10">Versie: {updated}</p>

        <div className="prose prose-sm sm:prose max-w-none prose-headings:font-bold prose-headings:text-navy-900 prose-p:text-navy-900/70 prose-li:text-navy-900/70 prose-a:text-gold-600">

          <h2>Artikel 1 – Identiteit van de ondernemer</h2>
          <p>
            <strong>{COMPANY.name}</strong><br />
            Vestigingsplaats: {COMPANY.location}, Nederland<br />
            KvK-nummer: {COMPANY.kvk}<br />
            E-mail: <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a><br />
            Telefoon: {COMPANY.phoneDisplay}
          </p>

          <h2>Artikel 2 – Toepasselijkheid</h2>
          <p>
            Deze algemene voorwaarden zijn van toepassing op alle offertes, opdrachten en overeenkomsten
            tussen {COMPANY.name} en de opdrachtgever, tenzij schriftelijk anders is overeengekomen.
          </p>

          <h2>Artikel 3 – Offertes</h2>
          <p>
            Alle offertes zijn vrijblijvend en geldig gedurende 30 dagen, tenzij een andere termijn is
            aangegeven. {COMPANY.name} is niet gebonden aan een offerte als de opdrachtgever redelijkerwijs
            had kunnen begrijpen dat de offerte een kennelijke vergissing of verschrijving bevat.
          </p>

          <h2>Artikel 4 – Uitvoering van de overeenkomst</h2>
          <p>
            {COMPANY.name} zal de werkzaamheden naar beste inzicht en vermogen uitvoeren, overeenkomstig
            de eisen van goed vakmanschap. De opdrachtgever zorgt voor een toegankelijke en veilige
            werkplek en verstrekt tijdig de benodigde informatie en toegang.
          </p>

          <h2>Artikel 5 – Wijzigingen en meerwerk</h2>
          <p>
            Wijzigingen in de opdracht die tot meer of minder werk leiden worden als meerwerk respectievelijk
            minderwerk verrekend. Meerwerk wordt slechts uitgevoerd na schriftelijke of digitale
            bevestiging van de opdrachtgever.
          </p>

          <h2>Artikel 6 – Betaling</h2>
          <p>
            Betaling dient te geschieden binnen 14 dagen na factuurdatum, tenzij anders overeengekomen.
            Bij te late betaling is de opdrachtgever van rechtswege in verzuim en is wettelijke rente
            verschuldigd. Alle (buiten)gerechtelijke incassokosten komen voor rekening van de opdrachtgever.
          </p>

          <h2>Artikel 7 – Garantie</h2>
          <p>
            {COMPANY.name} staat in voor de kwaliteit van de uitgevoerde werkzaamheden. Op installatiewerk
            geldt een garantietermijn van 2 jaar, op constructief werk 5 jaar, tenzij schriftelijk anders
            overeengekomen. Garantie vervalt bij onoordeelkundig gebruik of wijzigingen door derden.
          </p>

          <h2>Artikel 8 – Aansprakelijkheid</h2>
          <p>
            De aansprakelijkheid van {COMPANY.name} is beperkt tot het bedrag dat in het kader van de
            betreffende opdracht in rekening is gebracht, dan wel het bedrag dat door de
            aansprakelijkheidsverzekering wordt uitgekeerd. {COMPANY.name} is niet aansprakelijk voor
            indirecte schade of gevolgschade.
          </p>

          <h2>Artikel 9 – Toepasselijk recht en geschillen</h2>
          <p>
            Op alle overeenkomsten is Nederlands recht van toepassing. Geschillen worden bij voorkeur
            in goed overleg opgelost. Indien dat niet mogelijk is, is de bevoegde rechter in het
            arrondissement Rotterdam exclusief bevoegd.
          </p>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-100 flex gap-4 flex-wrap">
          <Link href="/" className="text-sm text-gold-600 hover:text-gold-500 font-semibold">← Terug naar home</Link>
          <Link href="/privacy" className="text-sm text-navy-900/50 hover:text-navy-900">Privacybeleid</Link>
        </div>
      </div>
    </main>
  )
}
