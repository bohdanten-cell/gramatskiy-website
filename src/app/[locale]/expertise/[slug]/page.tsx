import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getTranslations } from 'next-intl/server'
import AnimateIn from '@/components/ui/AnimateIn'
import SectionLabel from '@/components/ui/SectionLabel'
import { getData } from '@/lib/getData'
import * as enData from '@/lib/data'

interface Props { params: Promise<{ locale: string; slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params
  const item = getData(locale).expertise.find((e) => e.slug === slug)
  if (!item) return {}
  return { title: item.title, description: item.short }
}

export async function generateStaticParams() {
  return enData.expertise.flatMap((e) =>
    ['en', 'ua'].map((locale) => ({ locale, slug: e.slug }))
  )
}

export default async function ExpertiseItemPage({ params }: Props) {
  const { locale, slug } = await params
  const t = await getTranslations('expertise')
  const { expertise, cases } = getData(locale)
  const p = (path: string) => (locale === 'en' ? path : `/ua${path}`)

  const item = expertise.find((e) => e.slug === slug)
  if (!item) notFound()

  const related = cases.filter((c) => c.expertise === item.title).slice(0, 3)

  return (
    <>
      <section className="pt-32 pb-16 bg-[#f8f9fc]">
        <div className="container-wide">
          <AnimateIn>
            <Link href={p('/expertise')} className="inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-[#315EFB] transition-colors mb-8">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
              {t('backLink')}
            </Link>
            <SectionLabel className="mb-4">{item.category}</SectionLabel>
            <h1 className="text-5xl lg:text-6xl font-bold text-[#0a0a0a] tracking-tight leading-tight mb-6">{item.title}</h1>
            <p className="text-xl text-gray-500 max-w-2xl leading-relaxed">{item.short}</p>
          </AnimateIn>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
            <AnimateIn className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-[#0a0a0a] mb-5">{t('overviewTitle')}</h2>
              <p className="text-gray-600 leading-relaxed text-lg">{item.description}</p>
            </AnimateIn>
            <AnimateIn delay={0.1} className="bg-[#f8f9fc] rounded-xl p-6">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-400 mb-5">{t('servicesTitle')}</h3>
              <ul className="space-y-3">
                {item.services.map((s) => (
                  <li key={s} className="flex items-start gap-2.5 text-sm text-gray-700">
                    <div className="w-4 h-4 rounded-full bg-[#eef1ff] flex items-center justify-center mt-0.5 flex-shrink-0">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#315EFB]" />
                    </div>
                    {s}
                  </li>
                ))}
              </ul>
            </AnimateIn>
          </div>
        </div>
      </section>

      <section className="section-padding bg-[#f8f9fc]">
        <div className="container-wide">
          <AnimateIn className="mb-12"><h2 className="text-3xl font-bold text-[#0a0a0a]">{t('whyTitle')}</h2></AnimateIn>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {item.advantages.map((adv, i) => (
              <AnimateIn key={adv.title} delay={i * 0.1}>
                <div className="bg-white border border-gray-100 rounded-xl p-6">
                  <div className="w-8 h-8 rounded-lg bg-[#315EFB] flex items-center justify-center mb-4">
                    <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>
                  </div>
                  <h3 className="font-bold text-[#0a0a0a] mb-2">{adv.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{adv.text}</p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section-padding bg-white">
          <div className="container-wide">
            <AnimateIn className="mb-10"><h2 className="text-2xl font-bold text-[#0a0a0a]">{t('relatedCases')}</h2></AnimateIn>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {related.map((c, i) => (
                <AnimateIn key={c.slug} delay={i * 0.09}>
                  <Link href={p(`/cases/${c.slug}`)} className="group flex flex-col border border-gray-100 rounded-xl p-6 hover:border-[#315EFB]/30 hover:shadow-md transition-all duration-300">
                    <div className="text-xs text-gray-400 mb-2">{c.industry} · {c.year}</div>
                    <h3 className="font-bold text-[#0a0a0a] mb-2 group-hover:text-[#315EFB] transition-colors">{c.title}</h3>
                    <p className="text-sm text-gray-500 line-clamp-2">{c.description}</p>
                  </Link>
                </AnimateIn>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-20 bg-[#0a0a0a]">
        <div className="container-wide text-center">
          <AnimateIn>
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">{t('ctaTitle', { title: item.title })}</h2>
            <p className="text-gray-400 mb-8 max-w-xl mx-auto">{t('ctaDesc')}</p>
            <Link href={p('/#contact')} className="inline-flex items-center gap-2 bg-[#315EFB] text-white font-semibold px-7 py-3.5 rounded-md hover:bg-[#2447e6] transition-colors">
              {t('ctaBtn')}
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </Link>
          </AnimateIn>
        </div>
      </section>
    </>
  )
}
