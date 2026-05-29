import { getLocale, getTranslations } from 'next-intl/server'
import AnimateIn from '@/components/ui/AnimateIn'
import SectionLabel from '@/components/ui/SectionLabel'
import { getData } from '@/lib/getData'

export default async function StatsSection() {
  const locale = await getLocale()
  const t = await getTranslations('stats')
  const { stats } = getData(locale)

  return (
    <section className="section-padding bg-white">
      <div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <AnimateIn>
            <SectionLabel className="mb-4">{t('sectionLabel')}</SectionLabel>
            <h2 className="text-3xl lg:text-4xl font-bold text-[#0a0a0a] tracking-tight leading-tight mb-6">
              {t('headline1')}
              <br />
              {t('headline2')}{' '}
              <span className={locale === 'ua' ? 'text-[#0a0a0a]' : 'text-[#315EFB]'}>{t('headline3')}</span>
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed max-w-md">{t('description')}</p>
          </AnimateIn>

          <div className="grid grid-cols-2 gap-6">
            {stats.map((s, i) => (
              <AnimateIn key={s.label} delay={i * 0.1}>
                <div className="border border-gray-100 rounded-xl p-6 hover:border-[#315EFB]/30 hover:shadow-sm transition-all duration-300">
                  <div className="text-4xl font-bold text-[#315EFB] mb-2 tracking-tight">{s.value}</div>
                  <div className="text-sm text-gray-500">{s.label}</div>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>

        <AnimateIn className="mt-16 pt-12 border-t border-gray-100">
          <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-8 text-center">
            {t('recognizedBy')}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-16">
            {['Legal 500', 'Chambers Europe', 'IFLR1000', 'Best Lawyers', "Who's Who Legal"].map((name) => (
              <div key={name} className="text-sm font-semibold text-gray-400 hover:text-gray-600 transition-colors cursor-default">
                {name}
              </div>
            ))}
          </div>
        </AnimateIn>
      </div>
    </section>
  )
}
