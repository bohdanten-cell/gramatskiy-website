import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getTranslations } from 'next-intl/server'
import AnimateIn from '@/components/ui/AnimateIn'
import Badge from '@/components/ui/Badge'
import { getData } from '@/lib/getData'
import * as enData from '@/lib/data'

interface Props { params: Promise<{ locale: string; slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params
  const item = getData(locale).cases.find((c) => c.slug === slug)
  if (!item) return {}
  return { title: item.title, description: item.description }
}

export async function generateStaticParams() {
  return enData.cases.flatMap((c) => ['en', 'ua'].map((locale) => ({ locale, slug: c.slug })))
}

export default async function CaseItemPage({ params }: Props) {
  const { locale, slug } = await params
  const t = await getTranslations('cases')
  const { cases } = getData(locale)
  const p = (path: string) => (locale === 'en' ? path : `/ua${path}`)

  const item = cases.find((c) => c.slug === slug)
  if (!item) notFound()

  const related = cases.filter((c) => c.slug !== slug && c.industry === item.industry).slice(0, 2)

  return (
    <>
      <section className="pt-32 pb-16 bg-[#0a0a0a]">
        <div className="container-wide">
          <AnimateIn>
            <Link href={p('/cases')} className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-300 transition-colors mb-8">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
              {t('backLink')}
            </Link>
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <Badge variant="blue">{item.expertise}</Badge>
              <span className="text-gray-500 text-sm">{item.industry}</span>
              <span className="text-gray-600">·</span>
              <span className="text-gray-500 text-sm">{item.year}</span>
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight mb-6">{item.title}</h1>
          </AnimateIn>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
            <AnimateIn className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="text-sm font-semibold uppercase tracking-wider text-gray-400 mb-4">{t('overview')}</h2>
                <p className="text-gray-700 text-lg leading-relaxed">{item.description}</p>
              </div>
              <div className="bg-[#eef1ff] border border-[#315EFB]/20 rounded-xl p-6">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-[#315EFB] mb-3">{t('result')}</h3>
                <p className="text-[#0a0a0a] font-medium">{item.result}</p>
              </div>
            </AnimateIn>
            <AnimateIn delay={0.1} className="space-y-5">
              <div className="bg-[#f8f9fc] rounded-xl p-5">
                <div className="space-y-4">
                  {[
                    { label: t('practiceArea'), value: item.expertise },
                    { label: t('industry'), value: item.industry },
                    { label: t('year'), value: item.year },
                  ].map((row) => (
                    <div key={row.label} className="flex justify-between text-sm border-b border-gray-100 pb-3 last:border-0 last:pb-0">
                      <span className="text-gray-400">{row.label}</span>
                      <span className="text-[#0a0a0a] font-medium">{row.value}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-[#f8f9fc] rounded-xl p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">{t('tags')}</p>
                <div className="flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => <Badge key={tag} variant="gray">{tag}</Badge>)}
                </div>
              </div>
              <Link href={p('/#contact')} className="block w-full text-center bg-[#315EFB] text-white font-semibold px-5 py-3 rounded-md hover:bg-[#2447e6] transition-colors text-sm">
                {t('discussBtn')}
              </Link>
            </AnimateIn>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="py-16 bg-[#f8f9fc]">
          <div className="container-wide">
            <AnimateIn className="mb-10"><h2 className="text-xl font-bold text-[#0a0a0a]">{t('relatedCases')}</h2></AnimateIn>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {related.map((c, i) => (
                <AnimateIn key={c.slug} delay={i * 0.09}>
                  <Link href={p(`/cases/${c.slug}`)} className="group border border-gray-100 rounded-xl p-5 hover:border-[#315EFB]/30 hover:shadow-md transition-all duration-300 flex flex-col bg-white">
                    <Badge variant="blue" className="mb-3 self-start">{c.expertise}</Badge>
                    <h3 className="font-bold text-[#0a0a0a] group-hover:text-[#315EFB] transition-colors mb-1">{c.title}</h3>
                    <p className="text-sm text-gray-500 line-clamp-2">{c.description}</p>
                  </Link>
                </AnimateIn>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
