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
  return { title: products.abon.name, description: products.abon.description }
}

export default async function AbonPage({ params }: Props) {
  const { locale } = await params
  const t = await getTranslations('products')
  const { products } = getData(locale)
  const { abon } = products
  const p = (path: string) => (locale === 'en' ? path : `/ua${path}`)

  return (
    <>
      <section className="pt-32 pb-20 bg-[#0a0a0a] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#315EFB]/8 blur-[120px] rounded-full pointer-events-none" />
        <div className="container-wide relative">
          <AnimateIn>
            <Link href={p('/products')} className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-300 transition-colors mb-8">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
              {t('backToProducts')}
            </Link>
            <SectionLabel className="mb-5" light>{locale === 'ua' ? 'Підписка' : 'Subscription'}</SectionLabel>
            <h1 className="text-5xl lg:text-6xl font-bold text-white tracking-tight leading-tight mb-4">{abon.name}</h1>
            <p className="text-[#315EFB] text-xl font-semibold mb-6">{abon.tagline}</p>
            <p className="text-gray-400 text-lg max-w-xl leading-relaxed mb-10">{abon.description}</p>
            <Link href="#contact" className="inline-flex items-center gap-2 bg-[#315EFB] text-white font-semibold px-7 py-3.5 rounded-md hover:bg-[#2447e6] transition-colors">
              {t('getStarted')}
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
              <h2 className="text-3xl lg:text-4xl font-bold text-[#0a0a0a] tracking-tight mb-5">{locale === 'ua' ? 'Юридична підтримка не повинна бути непередбачуваною' : "Legal support shouldn't be unpredictable"}</h2>
              <p className="text-gray-500 leading-relaxed">{abon.problem}</p>
            </AnimateIn>
            <AnimateIn delay={0.1}>
              <SectionLabel className="mb-4">{t('solution')}</SectionLabel>
              <h2 className="text-3xl lg:text-4xl font-bold text-[#0a0a0a] tracking-tight mb-5">{locale === 'ua' ? 'Юридична експертиза за підпискою' : 'Legal expertise on subscription'}</h2>
              <p className="text-gray-500 leading-relaxed">{abon.solution}</p>
            </AnimateIn>
          </div>
        </div>
      </section>

      <section className="section-padding bg-[#f8f9fc]">
        <div className="container-wide">
          <AnimateIn className="text-center mb-14">
            <SectionLabel className="mb-4 justify-center">{t('benefits')}</SectionLabel>
            <h2 className="text-3xl lg:text-4xl font-bold text-[#0a0a0a] tracking-tight">{locale === 'ua' ? 'Чому варто обрати Abon' : 'Why choose Abon'}</h2>
          </AnimateIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {abon.benefits.map((b, i) => (
              <AnimateIn key={b.title} delay={i * 0.08}>
                <div className="bg-white border border-gray-100 rounded-xl p-6 h-full">
                  <div className="w-10 h-10 rounded-xl bg-[#315EFB] flex items-center justify-center mb-4">
                    <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>
                  </div>
                  <h3 className="font-bold text-[#0a0a0a] mb-2">{b.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{b.text}</p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-wide">
          <AnimateIn className="text-center mb-14">
            <SectionLabel className="mb-4 justify-center">{t('pricing')}</SectionLabel>
            <h2 className="text-3xl lg:text-4xl font-bold text-[#0a0a0a] tracking-tight">{t('choosePlan')}</h2>
          </AnimateIn>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {abon.tiers.map((tier, i) => (
              <AnimateIn key={tier.name} delay={i * 0.08}>
                <div className={`rounded-xl p-7 h-full flex flex-col ${i === 1 ? 'bg-[#315EFB] text-white ring-2 ring-[#315EFB] ring-offset-2' : 'bg-white border border-gray-100'}`}>
                  {i === 1 && <div className="text-xs font-bold uppercase tracking-widest text-white/70 mb-2">{t('mostPopular')}</div>}
                  <h3 className={`text-xl font-bold mb-1 ${i === 1 ? 'text-white' : 'text-[#0a0a0a]'}`}>{tier.name}</h3>
                  <div className={`text-3xl font-bold mb-6 ${i === 1 ? 'text-white' : 'text-[#315EFB]'}`}>{tier.price}</div>
                  <ul className="space-y-3 flex-1">
                    {tier.features.map((f) => (
                      <li key={f} className={`flex items-start gap-2.5 text-sm ${i === 1 ? 'text-white/90' : 'text-gray-600'}`}>
                        <svg className={`w-4 h-4 mt-0.5 flex-shrink-0 ${i === 1 ? 'text-white' : 'text-[#315EFB]'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link href="#contact" className={`mt-8 block text-center font-semibold px-5 py-3 rounded-md text-sm transition-colors ${i === 1 ? 'bg-white text-[#315EFB] hover:bg-blue-50' : 'border border-[#315EFB] text-[#315EFB] hover:bg-[#eef1ff]'}`}>
                    {t('getStarted')}
                  </Link>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-[#f8f9fc]">
        <div className="container-wide">
          <AnimateIn className="mb-12">
            <SectionLabel className="mb-4">{t('howItWorks')}</SectionLabel>
            <h2 className="text-3xl lg:text-4xl font-bold text-[#0a0a0a] tracking-tight">{t('simpleProcess')}</h2>
          </AnimateIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {abon.process.map((p2, i) => (
              <AnimateIn key={p2.step} delay={i * 0.08}>
                <div className="bg-white border border-gray-100 rounded-xl p-6">
                  <div className="text-4xl font-black text-[#315EFB]/15 mb-3 leading-none">{p2.step}</div>
                  <h3 className="font-bold text-[#0a0a0a] mb-2">{p2.title}</h3>
                  <p className="text-sm text-gray-500">{p2.text}</p>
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
              <h2 className="text-4xl font-bold text-white mb-4">{t('readyToStart')}</h2>
              <p className="text-gray-400 mb-6">{t('tellBusiness')}</p>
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
