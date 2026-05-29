import type { Metadata } from 'next'
import Link from 'next/link'
import { getTranslations } from 'next-intl/server'
import AnimateIn from '@/components/ui/AnimateIn'
import SectionLabel from '@/components/ui/SectionLabel'
import ContactForm from '@/components/ui/ContactForm'
import { getData } from '@/lib/getData'

interface Props { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const { products } = getData(locale)
  return { title: products.audit360.name, description: products.audit360.description }
}

export default async function Audit360Page({ params }: Props) {
  const { locale } = await params
  const t = await getTranslations('products')
  const { products } = getData(locale)
  const { audit360 } = products
  const p = (path: string) => (locale === 'en' ? path : `/ua${path}`)

  return (
    <>
      <section className="pt-32 pb-20 bg-[#0a0a0a] relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#315EFB]/8 blur-[120px] rounded-full pointer-events-none" />
        <div className="container-wide relative">
          <AnimateIn>
            <Link href={p('/products')} className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-300 transition-colors mb-8">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
              {t('backToProducts')}
            </Link>
            <SectionLabel className="mb-5" light>{locale === 'ua' ? 'Правовий аудит' : 'Legal Audit'}</SectionLabel>
            <h1 className="text-5xl lg:text-6xl font-bold text-white tracking-tight leading-tight mb-4">{audit360.name}</h1>
            <p className="text-[#315EFB] text-xl font-semibold mb-6">{audit360.tagline}</p>
            <p className="text-gray-400 text-lg max-w-xl leading-relaxed mb-10">{audit360.description}</p>
            <Link href="#contact" className="inline-flex items-center gap-2 bg-[#315EFB] text-white font-semibold px-7 py-3.5 rounded-md hover:bg-[#2447e6] transition-colors">
              {t('requestAudit')}
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </Link>
          </AnimateIn>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <AnimateIn>
              <SectionLabel className="mb-4">{t('problem')}</SectionLabel>
              <h2 className="text-3xl font-bold text-[#0a0a0a] tracking-tight mb-5">{locale === 'ua' ? 'Правові ризики невидимі — поки не стає запізно' : "Legal risks are invisible until it's too late"}</h2>
              <p className="text-gray-500 leading-relaxed">{audit360.problem}</p>
            </AnimateIn>
            <AnimateIn delay={0.1}>
              <SectionLabel className="mb-4">{t('solution')}</SectionLabel>
              <h2 className="text-3xl font-bold text-[#0a0a0a] tracking-tight mb-5">{locale === 'ua' ? 'Системне 360° охоплення' : 'Systematic 360° coverage'}</h2>
              <p className="text-gray-500 leading-relaxed">{audit360.solution}</p>
            </AnimateIn>
          </div>
        </div>
      </section>

      <section className="section-padding bg-[#f8f9fc]">
        <div className="container-wide">
          <AnimateIn className="mb-12">
            <SectionLabel className="mb-4">{t('dimensions')}</SectionLabel>
            <h2 className="text-3xl font-bold text-[#0a0a0a] tracking-tight">12 {locale === 'ua' ? 'правових' : 'legal'} <span className="text-[#315EFB]">{locale === 'ua' ? 'вимірів' : 'dimensions'}</span></h2>
          </AnimateIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {audit360.dimensions.map((dim, i) => (
              <AnimateIn key={dim} delay={i * 0.05}>
                <div className="bg-white border border-gray-100 rounded-xl px-5 py-4 flex items-center gap-3">
                  <div className="w-7 h-7 rounded-full bg-[#eef1ff] flex items-center justify-center flex-shrink-0">
                    <span className="text-[#315EFB] text-xs font-bold">{String(i + 1).padStart(2, '0')}</span>
                  </div>
                  <span className="text-sm text-gray-700 font-medium">{dim}</span>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-wide">
          <AnimateIn className="mb-12">
            <SectionLabel className="mb-4">{t('deliverables')}</SectionLabel>
            <h2 className="text-3xl font-bold text-[#0a0a0a] tracking-tight">{locale === 'ua' ? 'Що ви отримаєте' : 'What you receive'}</h2>
          </AnimateIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {audit360.deliverables.map((d, i) => (
              <AnimateIn key={d.title} delay={i * 0.08}>
                <div className="border border-gray-100 rounded-xl p-7 hover:border-[#315EFB]/30 hover:shadow-md transition-all duration-300">
                  <div className="w-10 h-10 rounded-xl bg-[#315EFB] flex items-center justify-center mb-4">
                    <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                  </div>
                  <h3 className="font-bold text-[#0a0a0a] mb-2">{d.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{d.text}</p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-[#f8f9fc]">
        <div className="container-wide">
          <AnimateIn className="mb-12">
            <SectionLabel className="mb-4">{t('process')}</SectionLabel>
            <h2 className="text-3xl font-bold text-[#0a0a0a] tracking-tight">{locale === 'ua' ? 'Як проходить аудит' : 'How the audit works'}</h2>
          </AnimateIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {audit360.process.map((p2, i) => (
              <AnimateIn key={p2.step} delay={i * 0.08}>
                <div className="bg-white border border-gray-100 rounded-xl p-6">
                  <div className="text-4xl font-black text-[#315EFB]/15 mb-3">{p2.step}</div>
                  <h3 className="font-bold text-[#0a0a0a] mb-2">{p2.title}</h3>
                  <p className="text-sm text-gray-500">{p2.text}</p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-wide">
          <AnimateIn className="mb-10"><h2 className="text-2xl font-bold text-[#0a0a0a]">{t('whenToUse')}</h2></AnimateIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {audit360.useCases.map((uc, i) => (
              <AnimateIn key={uc} delay={i * 0.06}>
                <div className="flex items-center gap-3 border border-gray-100 rounded-xl px-5 py-4">
                  <div className="w-2 h-2 rounded-full bg-[#315EFB] flex-shrink-0" />
                  <span className="text-sm text-gray-700">{uc}</span>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="section-padding bg-[#0a0a0a]">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <AnimateIn>
              <h2 className="text-4xl font-bold text-white mb-4">{t('requestYourAudit')}</h2>
              <p className="text-gray-400 mb-6">{locale === 'ua' ? 'Розкажіть про ваш бізнес — ми підберемо обсяг аудиту.' : "Tell us about your business and we'll scope the audit for your specific needs."}</p>
            </AnimateIn>
            <AnimateIn delay={0.1}>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-7"><ContactForm dark /></div>
            </AnimateIn>
          </div>
        </div>
      </section>
    </>
  )
}
