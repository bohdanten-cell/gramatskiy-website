'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { useTranslations, useLocale } from 'next-intl'

export default function HeroSection() {
  const t = useTranslations('hero')
  const locale = useLocale()
  const p = (path: string) => (locale === 'en' ? path : `/ua${path}`)

  return (
    <section className="relative min-h-screen flex items-start lg:items-center overflow-hidden bg-[#080b14]">

      {/* ── BACKGROUND ─────────────────────────────────── */}
      <div
        className="absolute inset-0 bg-[#060810]"
        style={{ backgroundImage: 'url(/contract.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }}
      >
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-[#060810]/80" />
        {/* Subtle gradient left */}
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(105deg, rgba(6,8,16,0.55) 0%, transparent 70%)' }}
        />
        {/* Bottom vignette */}
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[#060810] to-transparent" />
      </div>

      {/* ── CONTENT ──────────────────────────────────────────── */}
      <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-36 pb-52 lg:pt-16 lg:pb-40">
        <div className="max-w-2xl lg:max-w-4xl lg:mx-auto lg:text-center">

          {/* Overline */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="mb-6"
          >
            <span className="inline-flex items-center gap-2 border border-white/15 bg-white/[0.04] text-white/80 text-sm font-medium px-4 py-2 rounded-full">
              <img src="/Logo.svg" alt="" className="w-5 h-5 object-contain flex-shrink-0" />
              {t('label')}
            </span>
          </motion.div>

          {/* Main headline */}
          <motion.h1
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="font-bold text-white leading-[1.1] tracking-[-0.025em] mb-5"
            style={{ fontSize: 'clamp(1.75rem, 4vw, 3.6rem)' }}
          >
            {t('headline1')}
            <br />
            {t('headline2')}
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="text-white/70 text-base leading-relaxed max-w-md mb-8 lg:max-w-xl lg:mx-auto"
          >
            {t('description')}
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col sm:flex-row flex-wrap gap-3 lg:justify-center"
          >
            <Link
              href={p('/#contact')}
              className="group inline-flex justify-center items-center gap-2.5 bg-[#315EFB] hover:bg-[#2447e6] font-semibold px-9 py-4 rounded-lg text-white text-base transition-colors duration-200 active:scale-[0.97] w-full sm:w-auto"
            >
              {t('ctaPrimary')}
            </Link>
            <Link
              href={p('/cases')}
              className="inline-flex justify-center items-center gap-2 font-semibold px-9 py-4 rounded-lg text-white text-base border border-[#315EFB] hover:bg-[#315EFB]/10 transition-all duration-200 active:scale-[0.97] w-full sm:w-auto"
            >
              {t('ctaSecondary')}
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Stats bar */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.68 }}
        className="absolute bottom-0 inset-x-0 z-10 border-t border-white/[0.08]"
        style={{ background: 'rgba(8,11,20,0.7)', backdropFilter: 'blur(16px)' }}
      >
        <div className="w-full py-5 grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/[0.08]">
          {[
            { value: '27+', label: t('stat1Label') },
            { value: '500+', label: t('stat2Label') },
            { value: '200+', label: t('stat3Label') },
            { value: '12', label: t('stat4Label') },
          ].map((s) => (
            <div key={s.label} className="flex flex-col items-center gap-0.5 py-2">
              <span className="text-2xl font-bold text-white tracking-tight">{s.value}</span>
              <span className="text-[12px] text-white/40 font-medium">{s.label}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
