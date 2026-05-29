'use client'
import { useState } from 'react'
import { useTranslations } from 'next-intl'

interface ContactFormProps {
  dark?: boolean
}

export default function ContactForm({ dark }: ContactFormProps) {
  const t = useTranslations('form')
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

  const inputClass = dark
    ? 'w-full bg-white/10 border border-white/20 text-white placeholder-white/50 rounded-md px-4 py-3 text-sm focus:outline-none focus:border-[#315EFB] transition-colors'
    : 'w-full bg-white border border-gray-200 text-[#0a0a0a] placeholder-gray-400 rounded-md px-4 py-3 text-sm focus:outline-none focus:border-[#315EFB] focus:ring-1 focus:ring-[#315EFB] transition-colors'

  if (sent) {
    return (
      <div className="text-center py-8">
        <div className="w-12 h-12 rounded-full bg-[#315EFB] flex items-center justify-center mx-auto mb-4">
          <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <p className={dark ? 'text-white font-medium' : 'text-[#0a0a0a] font-medium'}>
          {t('successMessage')}
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={`block text-xs font-medium mb-1.5 ${dark ? 'text-white/70' : 'text-gray-600'}`}>
            {t('name')} *
          </label>
          <input required type="text" placeholder={t('namePlaceholder')} className={inputClass} />
        </div>
        <div>
          <label className={`block text-xs font-medium mb-1.5 ${dark ? 'text-white/70' : 'text-gray-600'}`}>
            {t('phone')} *
          </label>
          <input required type="tel" placeholder={t('phonePlaceholder')} className={inputClass} />
        </div>
      </div>
      <div>
        <label className={`block text-xs font-medium mb-1.5 ${dark ? 'text-white/70' : 'text-gray-600'}`}>
          {t('company')}
        </label>
        <input type="text" placeholder={t('companyPlaceholder')} className={inputClass} />
      </div>
      <div>
        <label className={`block text-xs font-medium mb-1.5 ${dark ? 'text-white/70' : 'text-gray-600'}`}>
          {t('message')} *
        </label>
        <textarea
          required
          rows={4}
          placeholder={t('messagePlaceholder')}
          className={inputClass + ' resize-none'}
        />
      </div>
      <button
        type="submit"
        className="w-full bg-[#315EFB] text-white font-semibold px-5 py-3 rounded-md hover:bg-[#2447e6] transition-colors text-base"
      >
        {t('submit')}
      </button>
    </form>
  )
}
