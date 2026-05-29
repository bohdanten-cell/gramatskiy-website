import { getLocale, getTranslations } from 'next-intl/server'
import AnimateIn from '@/components/ui/AnimateIn'
import ContactForm from '@/components/ui/ContactForm'

export default async function CtaSection() {
  const locale = await getLocale()
  const t = await getTranslations('cta')

  return (
    <section id="contact" className="section-padding bg-[#0a0a0a] relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-[#315EFB]/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="container-wide relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          <AnimateIn>
            <div className="flex items-center gap-2 mb-6">
              <span className="w-4 h-px bg-[#315EFB]" />
              <span className="text-[#315EFB] text-xs font-semibold uppercase tracking-widest">{t('label')}</span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-white tracking-tight leading-tight mb-6">
              {t('headline1')}
              <br />
              {t('headline2')}{' '}
              <span className={locale === 'ua' ? 'text-white' : 'text-[#315EFB]'}>{t('headline3')}</span>
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-10">{t('description')}</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Address */}
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 hover:bg-[#315EFB]/20 hover:scale-110 transition-all duration-200 flex items-center justify-center flex-shrink-0">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/><circle cx="12" cy="9" r="2.5"/>
                  </svg>
                </div>
                <div>
                  <div className="text-white text-sm font-medium">вул. Михайлівська, 16, Київ</div>
                  <div className="text-gray-500 text-xs">2–4 поверхи</div>
                </div>
              </div>
              {/* Email */}
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 hover:bg-[#315EFB]/20 hover:scale-110 transition-all duration-200 flex items-center justify-center flex-shrink-0">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400">
                    <rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 7 10 7 10-7"/>
                  </svg>
                </div>
                <div>
                  <a href="mailto:office@gramatskiy.com" className="text-white text-sm font-medium hover:text-[#315EFB] transition-colors">office@gramatskiy.com</a>
                  <div className="text-gray-500 text-xs">{t('emailSub')}</div>
                </div>
              </div>
              {/* Phone */}
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 hover:bg-[#315EFB]/20 hover:scale-110 transition-all duration-200 flex items-center justify-center flex-shrink-0">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.27h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.82a16 16 0 0 0 5.55 5.55l1.06-1.06a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.27 16z"/>
                  </svg>
                </div>
                <div>
                  <a href="tel:+380445811551" className="text-white text-sm font-medium hover:text-[#315EFB] transition-colors">+380 (44) 581-15-51</a>
                  <div className="text-gray-500 text-xs">{t('phoneSub')}</div>
                </div>
              </div>
              {/* Telegram */}
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 hover:bg-[#315EFB]/20 hover:scale-110 transition-all duration-200 flex items-center justify-center flex-shrink-0">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-gray-400">
                    <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.248-1.97 9.289c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L7.17 13.816l-2.96-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.646.77z"/>
                  </svg>
                </div>
                <div>
                  <a href="https://t.me/GramatskiyLaw" target="_blank" rel="noopener noreferrer" className="text-white text-sm font-medium hover:text-[#315EFB] transition-colors">@GramatskiyLaw</a>
                  <div className="text-gray-500 text-xs">Telegram</div>
                </div>
              </div>
              {/* Signal */}
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 hover:bg-[#315EFB]/20 hover:scale-110 transition-all duration-200 flex items-center justify-center flex-shrink-0">
                  <img src="/Signal.svg" alt="Signal" width="18" height="18" className="text-gray-400 brightness-0 invert opacity-60" />
                </div>
                <div>
                  <div className="text-white text-sm font-medium">@Gramatskiy.98</div>
                  <div className="text-gray-500 text-xs">Signal</div>
                </div>
              </div>
            </div>
          </AnimateIn>

          <AnimateIn delay={0.15}>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
              <h3 className="text-white font-bold text-xl mb-6">{t('formTitle')}</h3>
              <ContactForm dark />
            </div>
          </AnimateIn>
        </div>
      </div>
    </section>
  )
}
