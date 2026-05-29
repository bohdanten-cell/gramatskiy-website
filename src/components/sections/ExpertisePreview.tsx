import Link from 'next/link'
import { getLocale, getTranslations } from 'next-intl/server'
import AnimateIn from '@/components/ui/AnimateIn'
import SectionLabel from '@/components/ui/SectionLabel'
import { getData } from '@/lib/getData'
import ExpertiseTabs from './ExpertiseTabs'

export default async function ExpertisePreview() {
  const locale = await getLocale()
  const t = await getTranslations('expertise')
  const data = getData(locale)
  const p = (path: string) => (locale === 'en' ? path : `/ua${path}`)

  const FEATURED_SLUGS = [
    'business-protection',
    'litigation',
    'taxation',
    'real-estate',
    'criminal-defence',
    'intellectual-property',
  ]

  const practices = data.expertise
    .filter((e) => FEATURED_SLUGS.includes(e.slug))
    .sort((a, b) => FEATURED_SLUGS.indexOf(a.slug) - FEATURED_SLUGS.indexOf(b.slug))
    .map((e) => ({ slug: e.slug, title: e.title, icon: e.icon, short: e.short }))

  const FEATURED_INDUSTRIES = [
    'construction',
    'information-technology',
    'financial-services',
    'energy',
    'agribusiness',
    'international-trade',
  ]

  const allIndustries = (data as any).industries ?? []
  const industries = allIndustries
    .filter((i: any) => FEATURED_INDUSTRIES.includes(i.slug))
    .sort((a: any, b: any) => FEATURED_INDUSTRIES.indexOf(a.slug) - FEATURED_INDUSTRIES.indexOf(b.slug))

  return (
    <section className="section-padding bg-[#f8f9fc]">
      <div className="container-wide">
        <AnimateIn className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div>
            <SectionLabel className="mb-4">{t('sectionLabel')}</SectionLabel>
            <h2 className="text-3xl lg:text-4xl font-bold text-[#0a0a0a] tracking-tight leading-tight">
              {t('headline1')} {t('headline2')}
            </h2>
          </div>
        </AnimateIn>

        <AnimateIn>
          <ExpertiseTabs
            practices={practices}
            industries={industries}
            practicesLabel={locale === 'ua' ? 'Практики' : 'Practices'}
            industriesLabel={locale === 'ua' ? 'Індустрії' : 'Industries'}
            practicesPath={p('/expertise')}
            viewAllPath={p('/expertise')}
            viewAllLabel={locale === 'ua' ? 'Усі практики' : 'All practices'}
            viewAllIndustriesPath={p('/expertise?tab=industries')}
            viewAllIndustriesLabel={locale === 'ua' ? 'Усі індустрії' : 'All industries'}
          />
        </AnimateIn>
      </div>
    </section>
  )
}
