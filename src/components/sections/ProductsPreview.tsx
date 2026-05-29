import Link from 'next/link'
import { getLocale, getTranslations } from 'next-intl/server'
import AnimateIn from '@/components/ui/AnimateIn'
import SectionLabel from '@/components/ui/SectionLabel'

export default async function ProductsPreview() {
  const locale = await getLocale()
  const t = await getTranslations('products')
  const p = (path: string) => (locale === 'en' ? path : `/ua${path}`)

  const items = [
    {
      href: p('/products/abon'),
      label: locale === 'ua' ? 'Підписка' : 'Subscription',
      name: locale === 'ua' ? 'Абонентський юридичний супровід' : 'Gramatskiy Abon',
      tagline: locale === 'ua' ? 'Постійна юридична підтримка компанії за фіксованою щомісячною вартістю.' : 'Legal subscription for modern business',
      description: '',
      features: locale === 'ua'
        ? ['Персональний юрист', 'Перевірка договорів', 'Оперативні консультації', 'Супровід поточних питань']
        : ['Fixed monthly cost', 'Dedicated attorney', 'Priority response', 'Monthly legal audit'],
      cta: locale === 'ua' ? 'Детальніше' : 'Explore Abon',
    },
    {
      href: p('/products/audit360'),
      label: locale === 'ua' ? 'Аудит' : 'Audit',
      name: locale === 'ua' ? 'Юридичний аудит компанії' : 'Gramatskiy Audit360',
      tagline: locale === 'ua' ? 'Комплексна перевірка бізнесу для виявлення юридичних та корпоративних ризиків.' : 'Complete legal health check',
      description: '',
      features: locale === 'ua'
        ? ['Аналіз документів', 'Перевірка ризиків', 'Звіт для керівництва', 'План усунення проблем']
        : ['12 audit dimensions', 'Risk register', 'Executive report', 'Action plan'],
      cta: locale === 'ua' ? 'Детальніше' : 'Explore Audit360',
    },
  ]

  return (
    <section className="section-padding bg-[#0a0a0a]">
      <div className="container-wide">
        <AnimateIn className="mb-14">
          <SectionLabel className="mb-4">{t('sectionLabel')}</SectionLabel>
          <h2 className="text-3xl lg:text-4xl font-bold text-white tracking-tight leading-tight">
            {t('headline1')}{' '}
            <span className={locale === 'ua' ? 'text-white' : 'text-[#315EFB]'}>{t('headline2')}</span>
          </h2>
        </AnimateIn>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {items.map((item, i) => (
            <AnimateIn key={item.href} delay={i * 0.12}>
              <div className="group relative border border-white/10 rounded-xl p-8 lg:p-10 hover:border-[#315EFB]/50 transition-all duration-300 overflow-hidden">
                <div className="absolute top-0 right-0 w-48 h-48 bg-[#315EFB]/5 blur-3xl rounded-full pointer-events-none group-hover:bg-[#315EFB]/10 transition-all duration-500" />
                <div className="relative">
                  <div className="flex items-center gap-2 mb-6">
                    <span className="text-xs font-semibold uppercase tracking-widest text-[#315EFB] bg-[#315EFB]/10 px-2.5 py-1 rounded-full">
                      {item.label}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">{item.name}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-8">{item.tagline}</p>
                  <ul className="space-y-2.5 mb-8">
                    {item.features.map((f) => (
                      <li key={f} className="flex items-center gap-2.5 text-sm text-gray-300">
                        <div className="w-4 h-4 rounded-full bg-[#315EFB]/20 flex items-center justify-center flex-shrink-0">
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
  )
}
