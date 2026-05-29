import type { Metadata } from 'next'
import Link from 'next/link'
import { getTranslations } from 'next-intl/server'
import AnimateIn from '@/components/ui/AnimateIn'
import SectionLabel from '@/components/ui/SectionLabel'

interface Props { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  return { title: locale === 'ua' ? 'Сервіси' : 'Products' }
}

export default async function ProductsPage({ params }: Props) {
  const { locale } = await params
  const t = await getTranslations('products')
  const p = (path: string) => (locale === 'en' ? path : `/ua${path}`)

  const items = [
    {
      href: p('/products/abon'),
      label: locale === 'ua' ? 'Підписка' : 'Subscription',
      name: locale === 'ua' ? 'Абонентський юридичний супровід' : 'Gramatskiy Abon',
      tagline: locale === 'ua' ? 'Постійна юридична підтримка компанії за фіксованою щомісячною вартістю.' : 'Legal subscription for modern business',
      features: locale === 'ua'
        ? ['Персональний юрист', 'Перевірка договорів', 'Оперативні консультації', 'Супровід поточних питань']
        : ['Fixed monthly cost', 'Dedicated attorney', 'Priority response', 'Monthly legal audit'],
      cta: locale === 'ua' ? 'Детальніше' : 'Learn More',
    },
    {
      href: p('/products/audit360'),
      label: locale === 'ua' ? 'Аудит' : 'Audit',
      name: locale === 'ua' ? 'Юридичний аудит компанії' : 'Gramatskiy Audit360',
      tagline: locale === 'ua' ? 'Комплексна перевірка бізнесу для виявлення юридичних та корпоративних ризиків.' : 'Complete legal health check for your business',
      features: locale === 'ua'
        ? ['Аналіз документів', 'Перевірка ризиків', 'Звіт для керівництва', 'План усунення проблем']
        : ['12 audit dimensions', 'Risk register', 'Executive report', 'Action plan'],
      cta: locale === 'ua' ? 'Детальніше' : 'Learn More',
    },
  ]

  return (
    <>
      {/* Hero */}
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

      {/* Cards */}
      <section className="section-padding bg-white">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {items.map((item, i) => (
              <AnimateIn key={item.href} delay={i * 0.12}>
                <div className="group relative border border-gray-100 rounded-xl p-8 lg:p-10 hover:border-[#315EFB]/30 hover:shadow-xl hover:shadow-blue-50 transition-all duration-300 overflow-hidden">
                  <div className="absolute top-0 right-0 w-48 h-48 bg-[#315EFB]/5 blur-3xl rounded-full pointer-events-none group-hover:bg-[#315EFB]/8 transition-all duration-500" />
                  <div className="relative">
                    <div className="mb-6">
                      <span className="text-xs font-semibold uppercase tracking-widest text-[#315EFB] bg-[#eef1ff] px-2.5 py-1 rounded-full">
                        {item.label}
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold text-[#0a0a0a] mb-2">{item.name}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed mb-8">{item.tagline}</p>
                    <ul className="space-y-2.5 mb-8">
                      {item.features.map((f) => (
                        <li key={f} className="flex items-center gap-2.5 text-sm text-gray-600">
                          <div className="w-4 h-4 rounded-full bg-[#eef1ff] flex items-center justify-center flex-shrink-0">
                            <svg className="w-2.5 h-2.5 text-[#315EFB]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                            </svg>
                          </div>
                          {f}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={item.href}
                      className="flex w-full justify-center items-center gap-2 bg-[#315EFB] text-white font-semibold px-7 py-3.5 rounded-lg hover:bg-[#2447e6] transition-colors text-sm active:scale-[0.98]"
                    >
                      {item.cta}
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
