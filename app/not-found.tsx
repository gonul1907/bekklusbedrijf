import Link from 'next/link'
import { Home, ArrowLeft, Phone } from 'lucide-react'
import { COMPANY } from '@/lib/constants'

export default function NotFound() {
  return (
    <main className="min-h-screen bg-navy-900 flex items-center justify-center px-4">
      <div className="text-center max-w-lg">

        {/* Big 404 */}
        <div className="text-[8rem] sm:text-[10rem] font-black text-white/5 leading-none select-none mb-4">
          404
        </div>

        {/* Icon */}
        <div className="w-20 h-20 rounded-full bg-gold-500/15 border border-gold-500/30 flex items-center justify-center mx-auto mb-6 -mt-12">
          <Home className="w-9 h-9 text-gold-400" />
        </div>

        <h1 className="text-2xl sm:text-3xl font-black text-white mb-3">
          Pagina niet gevonden
        </h1>
        <p className="text-white/55 text-base leading-relaxed mb-10">
          De pagina die u zoekt bestaat niet of is verplaatst.
          Ga terug naar de homepage of neem contact met ons op.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/"
            className="flex items-center gap-2 px-7 py-3.5 bg-gold-500 text-navy-900 font-bold rounded-xl hover:bg-gold-400 transition-colors shadow-gold"
          >
            <ArrowLeft className="w-4 h-4" />
            Terug naar home
          </Link>
          <a
            href={`tel:${COMPANY.phone}`}
            className="flex items-center gap-2 px-7 py-3.5 border-2 border-white/20 text-white font-semibold rounded-xl hover:border-gold-400 hover:bg-white/5 transition-all"
          >
            <Phone className="w-4 h-4 text-gold-400" />
            Bel ons
          </a>
        </div>
      </div>
    </main>
  )
}
