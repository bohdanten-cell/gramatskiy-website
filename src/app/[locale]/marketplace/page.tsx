import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import AnimateIn from '@/components/ui/AnimateIn'
import SectionLabel from '@/components/ui/SectionLabel'
import MarketplaceCard from '@/components/ui/MarketplaceCard'
import { getData } from '@/lib/getData'

interface Props { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  return { title: locale === 'ua' ? 'Маркетплейс' : 'Marketplace' }
}

export default async function MarketplacePage({ params }: Props) {
  const { locale } = await params
  const t = await getTranslations('marketplace')
  const { marketplace } = getData(locale)
  const p = (path: string) => (locale === 'en' ? path : `/ua${path}`)

  return (
    <>
      <section className="relative pt-32 pb-20 overflow-hidden min-h-[420px]">
        <img
          src="/contract.jpg"
          alt=""
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0" style={{ background: 'rgba(6,8,16,0.88)' }} />
        <div className="relative container-wide">
          <AnimateIn>
            <SectionLabel className="mb-4 !text-[#315EFB]">{t('sectionLabel')}</SectionLabel>
            <h1 className="text-5xl lg:text-6xl font-bold text-white tracking-tight leading-tight mb-6">
              {t('headline1')} {t('headline2')}
            </h1>
            <p className="text-xl text-white/80 max-w-2xl leading-relaxed">{t('pageDesc')}</p>
          </AnimateIn>
        </div>
      </section>
      <section className="section-padding bg-white">
        <div className="container-wide">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {marketplace.map((item, i) => (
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
        </div>
      </section>
    </>
  )
}
