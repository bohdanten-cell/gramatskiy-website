import type { Metadata } from 'next'
import Link from 'next/link'
import { getTranslations } from 'next-intl/server'
import AnimateIn from '@/components/ui/AnimateIn'
import SectionLabel from '@/components/ui/SectionLabel'
import Badge from '@/components/ui/Badge'
import { getData } from '@/lib/getData'

interface Props { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  return { title: locale === 'ua' ? 'Кейси' : 'Cases' }
}

export default async function CasesPage({ params }: Props) {
  const { locale } = await params
  const t = await getTranslations('cases')
  const { cases } = getData(locale)
  const p = (path: string) => (locale === 'en' ? path : `/ua${path}`)

  return (
    <>
      <section className="relative pt-32 pb-20 overflow-hidden min-h-[420px]">
        <img
          src="/judge-gavel-table.jpg"
          alt=""
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0" style={{ background: 'rgba(6,8,16,0.88)' }} />
        <div className="relative container-wide">
          <AnimateIn>
            <SectionLabel className="mb-4 !text-[#315EFB]">{t('sectionLabel')}</SectionLabel>
            <h1 className="text-5xl lg:text-6xl font-bold text-white tracking-tight leading-tight mb-6">
              {t('pageTitle')}
            </h1>
            <p className="text-xl text-white/80 max-w-2xl leading-relaxed">{t('pageDesc')}</p>
          </AnimateIn>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-wide">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {cases.map((item, i) => (
              <AnimateIn key={item.slug} delay={i * 0.05} className="h-full">
                <Link
                  href={p(`/cases/${item.slug}`)}
                  className="group relative flex flex-col h-full min-h-[280px] rounded-2xl overflow-hidden bg-[#0d1525] p-6"
                >
                  {/* Background photo */}
                  <img
                    src={(item as any).image ?? '/case photo.jpg'}
                    alt=""
                    className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:opacity-30 transition-opacity duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d1525] via-[#0d1525]/70 to-transparent" />

                  {/* Top row */}
                  <div className="relative flex items-start justify-between mb-4">
                    <span className="text-[11px] font-semibold uppercase tracking-widest text-white/45">
                      {item.expertise} • {item.year}
                    </span>
                    <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-white/50 group-hover:border-white/50 group-hover:text-white transition-all duration-300 flex-shrink-0">
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H7M17 7v10" />
                      </svg>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="relative font-bold text-white text-lg leading-snug mb-auto">
                    {item.title}
                  </h3>

                  {/* Result */}
                  <div className="relative mt-5 pt-4 border-t border-white/10">
                    <p className="text-[10px] font-semibold uppercase tracking-widest text-white/35 mb-1.5">
                      {t('result')}
                    </p>
                    <p className="text-3xl font-bold text-[#315EFB] leading-none mb-1.5">
                      {(item as any).value}
                    </p>
                    <p className="text-xs text-white/55">
                      {(item as any).resultLabel ?? item.result}
                    </p>
                  </div>

                  {/* Tags */}
                  <div className="relative mt-4 flex flex-wrap gap-1.5">
                    {item.tags.slice(0, 2).map((tag) => (
                      <span key={tag} className="text-[11px] bg-white/10 text-white/60 px-3 py-1 rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                </Link>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
