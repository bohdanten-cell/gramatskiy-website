import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import AnimateIn from '@/components/ui/AnimateIn'
import SectionLabel from '@/components/ui/SectionLabel'
import Badge from '@/components/ui/Badge'
import { getData } from '@/lib/getData'

interface Props { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: 'Cathedrals' }
}

function formatDate(dateStr: string, locale: string) {
  return new Date(dateStr).toLocaleDateString(locale === 'ua' ? 'uk-UA' : 'en-GB', {
    day: 'numeric', month: 'long', year: 'numeric',
  })
}

export default async function CathedralsPage({ params }: Props) {
  const { locale } = await params
  const t = await getTranslations('cathedrals')
  const { cathedrals } = getData(locale)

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
      <section className="section-padding bg-white">
        <div className="container-wide">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {cathedrals.map((item, i) => (
              <AnimateIn key={item.slug} delay={i * 0.07}>
                <div className="group flex flex-col h-full border border-gray-100 rounded-xl overflow-hidden hover:border-[#315EFB]/30 hover:shadow-lg hover:shadow-blue-50 transition-all duration-300">
                  <div className="bg-gradient-to-br from-[#eef1ff] to-[#f8f9fc] h-40 flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 opacity-[0.04]">
                      <svg width="100%" height="100%">
                        <defs><pattern id={`g${i}`} width="20" height="20" patternUnits="userSpaceOnUse"><path d="M 20 0 L 0 0 0 20" fill="none" stroke="#315EFB" strokeWidth="0.8" /></pattern></defs>
                        <rect width="100%" height="100%" fill={`url(#g${i})`} />
                      </svg>
                    </div>
                    <div className="relative flex flex-col items-center gap-2">
                      <svg className="w-10 h-10 text-[#315EFB]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                      <span className="text-xs font-semibold text-[#315EFB]">{item.pages} {locale === 'ua' ? 'стор.' : 'pages'}</span>
                    </div>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-2 mb-3">
                      <Badge variant="blue">{item.category}</Badge>
                      <span className="text-xs text-gray-400">{formatDate(item.date, locale)}</span>
                    </div>
                    <h3 className="font-bold text-[#0a0a0a] text-base mb-3 leading-snug group-hover:text-[#315EFB] transition-colors flex-1">{item.title}</h3>
                    <p className="text-sm text-gray-500 leading-relaxed mb-5 line-clamp-3">{item.description}</p>
                    <a href={item.downloadUrl} className="inline-flex items-center gap-2 text-sm font-semibold text-[#315EFB] hover:text-[#2447e6] transition-colors mt-auto">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                      {t('downloadPdf')}
                    </a>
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
