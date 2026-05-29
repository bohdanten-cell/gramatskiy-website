import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getTranslations } from 'next-intl/server'
import AnimateIn from '@/components/ui/AnimateIn'
import Badge from '@/components/ui/Badge'
import ContactForm from '@/components/ui/ContactForm'
import { getData } from '@/lib/getData'
import * as enData from '@/lib/data'

interface Props { params: Promise<{ locale: string; slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params
  const item = getData(locale).marketplace.find((m) => m.slug === slug)
  if (!item) return {}
  return { title: item.title, description: item.description }
}

export async function generateStaticParams() {
  return enData.marketplace.flatMap((m) => ['en', 'ua'].map((locale) => ({ locale, slug: m.slug })))
}

export default async function MarketplaceItemPage({ params }: Props) {
  const { locale, slug } = await params
  const t = await getTranslations('products')
  const { marketplace } = getData(locale)
  const p = (path: string) => (locale === 'en' ? path : `/ua${path}`)
  const item = marketplace.find((m) => m.slug === slug)
  if (!item) notFound()

  return (
    <>
      <section className="pt-32 pb-16 bg-[#f8f9fc]">
        <div className="container-wide">
          <Link href={p('/marketplace')} className="inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-[#315EFB] transition-colors mb-8">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
            {locale === 'ua' ? 'Маркетплейс' : 'Marketplace'}
          </Link>
          <AnimateIn>
            <div className="flex flex-wrap items-center gap-3 mb-5">
              <Badge variant="blue">{item.category}</Badge>
              <span className="text-2xl font-bold text-[#315EFB]">{item.price}</span>
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-[#0a0a0a] tracking-tight leading-tight mb-5">{item.title}</h1>
            <p className="text-xl text-gray-500 max-w-2xl leading-relaxed">{item.description}</p>
          </AnimateIn>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-16">
            <AnimateIn className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="text-xl font-bold text-[#0a0a0a] mb-5">{t('whatIncluded')}</h2>
                <ul className="space-y-3">
                  {item.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-gray-700">
                      <div className="w-5 h-5 rounded-full bg-[#eef1ff] flex items-center justify-center flex-shrink-0 mt-0.5">
                        <svg className="w-3 h-3 text-[#315EFB]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                      </div>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </AnimateIn>
            <AnimateIn delay={0.1}>
              <div className="border border-gray-100 rounded-xl p-6 sticky top-24">
                <div className="text-3xl font-bold text-[#315EFB] mb-1">{item.price}</div>
                <p className="text-sm text-gray-500 mb-5">{t('onePurchase')}</p>
                <Link href={p('/#contact')} className="block w-full text-center bg-[#315EFB] text-white font-semibold px-5 py-3 rounded-md hover:bg-[#2447e6] transition-colors mb-3">
                  {t('purchase')}
                </Link>
                <Link href={p('/#contact')} className="block w-full text-center border border-gray-200 text-gray-700 font-semibold px-5 py-3 rounded-md hover:border-[#315EFB] hover:text-[#315EFB] transition-colors text-sm">
                  {t('requestDemo')}
                </Link>
                <p className="text-xs text-gray-400 text-center mt-4">{t('commercialLicense')}</p>
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#f8f9fc]">
        <div className="container-wide">
          <AnimateIn className="max-w-xl mx-auto text-center mb-10">
            <h2 className="text-2xl font-bold text-[#0a0a0a] mb-3">{t('haveQuestions')}</h2>
            <p className="text-gray-500">{t('teamHelp')}</p>
          </AnimateIn>
          <AnimateIn delay={0.1} className="max-w-xl mx-auto">
            <div className="bg-white border border-gray-100 rounded-2xl p-7"><ContactForm /></div>
          </AnimateIn>
        </div>
      </section>
    </>
  )
}
