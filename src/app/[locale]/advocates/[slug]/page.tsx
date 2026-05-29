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
  const person = getData(locale).advocates.find((a) => a.slug === slug)
  if (!person) return {}
  return { title: person.name }
}

export async function generateStaticParams() {
  return enData.advocates.flatMap((a) => ['en', 'ua'].map((locale) => ({ locale, slug: a.slug })))
}

export default async function AdvocateItemPage({ params }: Props) {
  const { locale, slug } = await params
  const t = await getTranslations('advocates')
  const { advocates, cases } = getData(locale)
  const p = (path: string) => (locale === 'en' ? path : `/ua${path}`)

  const person = advocates.find((a) => a.slug === slug)
  if (!person) notFound()

  const relatedCases = cases.filter((c) => person.expertise.some((e) => c.expertise === e)).slice(0, 3)

  return (
    <>
      <section className="pt-32 pb-16 bg-[#f8f9fc]">
        <div className="container-wide">
          <Link href={p('/advocates')} className="inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-[#315EFB] transition-colors mb-8">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
            {t('backLink')}
          </Link>
          <AnimateIn>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
              <div className="bg-gradient-to-br from-[#eef1ff] to-[#dbe4ff] rounded-2xl h-72 flex items-center justify-center">
                <div className="w-32 h-32 rounded-full bg-white/60 border-2 border-[#315EFB]/30 flex items-center justify-center shadow-lg">
                  <span className="text-5xl font-bold text-[#315EFB]">
                    {person.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                  </span>
                </div>
              </div>
              <div className="lg:col-span-2">
                <h1 className="text-4xl lg:text-5xl font-bold text-[#0a0a0a] tracking-tight mb-2">{person.name}</h1>
                <p className="text-[#315EFB] font-semibold text-lg mb-5">{person.title}</p>
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {person.expertise.map((e) => <Badge key={e} variant="blue">{e}</Badge>)}
                </div>
                <p className="text-gray-600 leading-relaxed">{person.bio}</p>
              </div>
            </div>
          </AnimateIn>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <AnimateIn className="space-y-6">
              <div className="bg-[#f8f9fc] rounded-xl p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-4">{t('industries')}</p>
                <div className="flex flex-wrap gap-1.5">
                  {person.industries.map((ind) => <Badge key={ind} variant="gray">{ind}</Badge>)}
                </div>
              </div>
              <div className="bg-[#f8f9fc] rounded-xl p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-4">{t('education')}</p>
                <ul className="space-y-2">
                  {person.education.map((e) => <li key={e} className="text-sm text-gray-700">{e}</li>)}
                </ul>
              </div>
              <div className="bg-[#f8f9fc] rounded-xl p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-4">{t('languages')}</p>
                <p className="text-sm text-gray-700">{person.languages.join(', ')}</p>
              </div>
              <div className="space-y-2">
                <a href={`mailto:${person.email}`} className="flex items-center gap-2 text-sm text-gray-600 hover:text-[#315EFB] transition-colors">
                  <svg className="w-4 h-4 text-[#315EFB]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                  {person.email}
                </a>
                <a href={`tel:${person.phone}`} className="flex items-center gap-2 text-sm text-gray-600 hover:text-[#315EFB] transition-colors">
                  <svg className="w-4 h-4 text-[#315EFB]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                  {person.phone}
                </a>
              </div>
            </AnimateIn>
            <div className="lg:col-span-2">
              {relatedCases.length > 0 && (
                <AnimateIn delay={0.1}>
                  <h2 className="text-xl font-bold text-[#0a0a0a] mb-6">{t('relatedCases')}</h2>
                  <div className="space-y-4">
                    {relatedCases.map((c) => (
                      <Link key={c.slug} href={p(`/cases/${c.slug}`)} className="group flex flex-col border border-gray-100 rounded-xl p-5 hover:border-[#315EFB]/30 hover:shadow-md transition-all duration-300">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge variant="blue">{c.expertise}</Badge>
                          <span className="text-xs text-gray-400">{c.year}</span>
                        </div>
                        <h3 className="font-bold text-[#0a0a0a] mb-1 group-hover:text-[#315EFB] transition-colors">{c.title}</h3>
                        <p className="text-sm text-gray-500 line-clamp-2">{c.description}</p>
                      </Link>
                    ))}
                  </div>
                </AnimateIn>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
