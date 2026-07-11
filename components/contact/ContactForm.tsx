'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, CheckCircle2 } from 'lucide-react'

interface FormData {
  name:    string
  phone:   string
  email:   string
  subject: string
  message: string
}

const subjects = [
  'Badkamerrenovatie',
  'Stukadoorswerk',
  'Tegelwerk',
  'Loodgieterswerk',
  'Sanitairinstallatie',
  'Woningrenovatie',
  'Binnenverbouwing',
  'Overig',
]

export default function ContactForm() {
  const [form, setForm] = useState<FormData>({
    name:    '',
    phone:   '',
    email:   '',
    subject: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [loading,   setLoading]   = useState(false)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    // Simulate async send (replace with real API call / mailto)
    await new Promise(r => setTimeout(r, 1200))
    setLoading(false)
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center text-center py-16 px-8 bg-white rounded-2xl shadow-card border border-gray-100 h-full"
      >
        <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-6">
          <CheckCircle2 className="w-9 h-9 text-green-600" />
        </div>
        <h3 className="text-2xl font-bold text-navy-900 mb-3">Bericht verzonden!</h3>
        <p className="text-navy-900/60 text-base leading-relaxed max-w-sm">
          Bedankt voor uw bericht. Wij nemen binnen{' '}
          <strong className="text-navy-900">24–48 uur</strong> contact met u op.
        </p>
      </motion.div>
    )
  }

  const inputClass =
    'w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-navy-900 text-sm placeholder:text-navy-900/40 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent focus:bg-white transition-all'

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-white rounded-2xl shadow-card border border-gray-100 p-8 lg:p-10 flex flex-col gap-5"
      noValidate
    >
      <div>
        <h2 className="text-2xl font-bold text-navy-900 mb-1">Vraag een offerte aan</h2>
        <p className="text-navy-900/50 text-sm">Gratis en volledig vrijblijvend. Wij reageren binnen 48 uur.</p>
      </div>

      {/* Name + Phone */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-navy-900/70 mb-1.5" htmlFor="name">
            Naam <span className="text-red-500">*</span>
          </label>
          <input
            id="name" name="name" type="text" required
            value={form.name} onChange={handleChange}
            placeholder="Uw volledige naam"
            className={inputClass}
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-navy-900/70 mb-1.5" htmlFor="phone">
            Telefoon
          </label>
          <input
            id="phone" name="phone" type="tel"
            value={form.phone} onChange={handleChange}
            placeholder="06 12 34 56 78"
            className={inputClass}
          />
        </div>
      </div>

      {/* Email */}
      <div>
        <label className="block text-xs font-semibold text-navy-900/70 mb-1.5" htmlFor="email">
          E-mailadres <span className="text-red-500">*</span>
        </label>
        <input
          id="email" name="email" type="email" required
          value={form.email} onChange={handleChange}
          placeholder="uw@email.nl"
          className={inputClass}
        />
      </div>

      {/* Subject */}
      <div>
        <label className="block text-xs font-semibold text-navy-900/70 mb-1.5" htmlFor="subject">
          Onderwerp <span className="text-red-500">*</span>
        </label>
        <select
          id="subject" name="subject" required
          value={form.subject} onChange={handleChange}
          className={inputClass}
        >
          <option value="" disabled>Kies een dienst…</option>
          {subjects.map(s => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      {/* Message */}
      <div>
        <label className="block text-xs font-semibold text-navy-900/70 mb-1.5" htmlFor="message">
          Bericht <span className="text-red-500">*</span>
        </label>
        <textarea
          id="message" name="message" required rows={5}
          value={form.message} onChange={handleChange}
          placeholder="Beschrijf uw situatie, wensen of vragen…"
          className={`${inputClass} resize-none`}
        />
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={loading}
        className="w-full py-4 bg-gold-500 text-navy-900 font-black text-base rounded-xl hover:bg-gold-400 transition-colors shadow-gold flex items-center justify-center gap-2 disabled:opacity-60"
      >
        {loading ? (
          <span className="flex items-center gap-2">
            <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
            </svg>
            Verzenden…
          </span>
        ) : (
          <>
            <Send className="w-4 h-4" />
            Vraag Offerte Aan
          </>
        )}
      </button>

      <p className="text-center text-xs text-navy-900/40">
        Door dit formulier in te sturen gaat u akkoord met ons{' '}
        <a href="/privacy" className="underline hover:text-navy-900">privacybeleid</a>.
      </p>
    </motion.form>
  )
}
