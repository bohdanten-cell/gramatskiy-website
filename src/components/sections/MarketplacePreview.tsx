import Link from 'next/link'
import { getLocale, getTranslations } from 'next-intl/server'
import AnimateIn from '@/components/ui/AnimateIn'
import SectionLabel from '@/components/ui/SectionLabel'
import MarketplaceCard from '@/components/ui/MarketplaceCard'
import { getData } from '@/lib/getData'

export default async function MarketplacePreview() {
  const locale = await getLocale()
  const t = await getTranslations('marketplace')
  const { marketplace } = getData(locale)
  const p = (path: string) => (locale === 'en' ? path : `/ua${path}`)
  const preview = marketplace.slice(0, 4)

  return (
    <section className="section-padding bg-[#f8f9fc]">
      <div className="container-wide">

        {/* Header */}
        <AnimateIn className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div>
            <SectionLabel className="mb-4">{t('sectionLabel')}</SectionLabel>
            <h2 className="text-3xl lg:text-4xl font-bold text-[#0a0a0a] tracking-tight leading-tight">
              {t('headline1')}{' '}
              <span className={locale === 'ua' ? 'text-[#0a0a0a]' : 'text-[#315EFB]'}>{t('headline2')}</span>
            </h2>
          </div>
        </AnimateIn>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {preview.map((item, i) => (
            <AnimateIn key={item.slug} delay={i * 0.07} className="h-full">
              <MarketplaceCard
                item={item}
                index={i}
                href={p(`/marketplace/${item.slug}`)}
                viewDetailsLabel={t('viewDetails')}
              />
            </AnimateIn>
          ))}
        </div>

        {/* Bottom CTA */}
        <AnimateIn className="mt-8 flex justify-center">
          <Link
            href={p('/marketplace')}
            className="flex sm:inline-flex w-full sm:w-auto justify-center items-center gap-2.5 border border-gray-200 text-[#0a0a0a] text-sm font-semibold px-6 py-3 rounded-lg hover:border-[#315EFB] hover:text-[#315EFB] transition-all duration-200"
          >
            {locale === 'ua' ? 'Переглянути всі матеріали' : 'Browse all materials'}
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </AnimateIn>

      </div>
    </section>
  )
}
