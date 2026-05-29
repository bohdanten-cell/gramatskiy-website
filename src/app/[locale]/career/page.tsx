import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import AnimateIn from '@/components/ui/AnimateIn'
import SectionLabel from '@/components/ui/SectionLabel'
import ContactForm from '@/components/ui/ContactForm'
import { getData } from '@/lib/getData'

interface Props { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  return { title: locale === 'ua' ? "Кар'єра" : 'Career' }
}

const levels: Record<string, string> = {
  'Junior Associate': 'bg-green-50 text-green-700',
  'Associate': 'bg-blue-50 text-blue-700',
  'Senior Associate': 'bg-purple-50 text-purple-700',
  'Management': 'bg-amber-50 text-amber-700',
  'Помічник юриста': 'bg-green-50 text-green-700',
  'Молодший юрист': 'bg-blue-50 text-blue-700',
  'Старший юрист': 'bg-purple-50 text-purple-700',
  'Менеджмент': 'bg-amber-50 text-amber-700',
}

export default async function CareerPage({ params }: Props) {
  const { locale } = await params
  const t = await getTranslations('career')
  const { careers } = getData(locale)

  const values = locale === 'ua'
    ? [
        { title: 'Складні справи', text: 'Резонансні угоди та спори — без рутинних файлів.' },
        { title: 'Менторство партнерів', text: 'Робота безпосередньо з партнерами та міжнародними експертами.' },
        { title: 'Визнання на ринку', text: 'Побудова репутації з провідним юридичним брендом.' },
        { title: 'Міжнародний досвід', text: 'Транскордонні справи, міжнародні клієнти, глобальні мережі.' },
      ]
    : [
        { title: 'Complex work', text: 'High-profile transactions and disputes — no routine files.' },
        { title: 'Senior mentorship', text: 'Work directly with partners and international experts.' },
        { title: 'Market recognition', text: 'Build credentials with a top-ranked legal brand.' },
        { title: 'International exposure', text: 'Cross-border matters, international clients, global networks.' },
      ]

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

      <section className="section-padding bg-[#f8f9fc]">
        <div className="container-wide">
          <AnimateIn className="mb-12"><h2 className="text-3xl font-bold text-[#0a0a0a]">{t('whyJoin')}</h2></AnimateIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((v, i) => (
              <AnimateIn key={v.title} delay={i * 0.08}>
                <div className="bg-white border border-gray-100 rounded-xl p-6">
                  <div className="w-8 h-8 rounded-lg bg-[#315EFB] mb-4 flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>
                  </div>
                  <h3 className="font-bold text-[#0a0a0a] mb-2">{v.title}</h3>
                  <p className="text-sm text-gray-500">{v.text}</p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-wide">
          <AnimateIn className="mb-12">
            <SectionLabel className="mb-4">{t('openPositions')}</SectionLabel>
            <h2 className="text-3xl font-bold text-[#0a0a0a]">{t('currentOpenings')}</h2>
          </AnimateIn>
          <div className="space-y-4">
            {careers.map((job, i) => (
              <AnimateIn key={job.id} delay={i * 0.07}>
                <div className="border border-gray-100 rounded-xl p-6 lg:p-8 hover:border-[#315EFB]/30 hover:shadow-md transition-all duration-300">
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-3">
                        <h3 className="font-bold text-[#0a0a0a] text-xl">{job.title}</h3>
                        <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${levels[job.level] ?? 'bg-gray-100 text-gray-600'}`}>{job.level}</span>
                      </div>
                      <div className="flex flex-wrap gap-3 text-sm text-gray-500 mb-4">
                        <span className="flex items-center gap-1.5">
                          <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                          {job.location}
                        </span>
                        <span>{job.type}</span>
                      </div>
                      <p className="text-gray-600 text-sm leading-relaxed mb-4">{job.description}</p>
                      <ul className="space-y-1.5">
                        {job.requirements.map((r) => (
                          <li key={r} className="flex items-start gap-2 text-sm text-gray-500">
                            <div className="w-1.5 h-1.5 rounded-full bg-[#315EFB] flex-shrink-0 mt-1.5" />
                            {r}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="flex-shrink-0">
                      <a href="mailto:hr@gramatskiy.com" className="inline-flex items-center gap-2 bg-[#315EFB] text-white font-semibold px-5 py-2.5 rounded-md hover:bg-[#2447e6] transition-colors text-sm">
                        {t('applyNow')}
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                      </a>
                    </div>
                  </div>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-[#f8f9fc]">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <AnimateIn>
              <h2 className="text-3xl font-bold text-[#0a0a0a] mb-4">{t('noRole')}</h2>
              <p className="text-gray-500 leading-relaxed mb-4">{t('speculativeDesc')}</p>
              <p className="text-sm text-gray-400">hr@gramatskiy.com</p>
            </AnimateIn>
            <AnimateIn delay={0.1}>
              <div className="bg-white border border-gray-100 rounded-2xl p-7">
                <h3 className="font-bold text-[#0a0a0a] mb-5">{t('speculative')}</h3>
                <ContactForm />
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>
    </>
  )
}
