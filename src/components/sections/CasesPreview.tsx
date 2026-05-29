import Link from 'next/link'
import { getLocale, getTranslations } from 'next-intl/server'
import AnimateIn from '@/components/ui/AnimateIn'
import SectionLabel from '@/components/ui/SectionLabel'
import Badge from '@/components/ui/Badge'
import { getData } from '@/lib/getData'

export default async function CasesPreview() {
  const locale = await getLocale()
  const t = await getTranslations('cases')
  const { cases } = getData(locale)
  const p = (path: string) => (locale === 'en' ? path : `/ua${path}`)

  const featured = cases[1]
  const side = [cases[0], cases[2]]

  const ArrowIcon = () => (
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H7M17 7v10" />
    </svg>
  )

  return (
    <section className="section-padding bg-[#f8f9fc]">
      <div className="container-wide">

        {/* Header */}
        <AnimateIn className="mb-10">
          <SectionLabel className="mb-4">{t('sectionLabel')}</SectionLabel>
          <h2 className="text-3xl lg:text-4xl font-bold text-[#0a0a0a] tracking-tight leading-tight">
            {t('headline1')} {t('headline2')}
          </h2>
        </AnimateIn>

        {/* Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-5 items-stretch">

          {/* Featured card */}
          <AnimateIn className="h-full">
            <Link
              href={p(`/cases/${featured.slug}`)}
              className="group relative flex flex-col justify-between h-full min-h-[480px] rounded-2xl overflow-hidden bg-[#0d1525] p-8"
            >
              <img
                src="/case photo.jpg"
                alt=""
                className="absolute inset-0 w-full h-full object-cover opacity-25 group-hover:opacity-35 transition-opacity duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d1525] via-[#0d1525]/70 to-transparent" />

              {/* Top row */}
              <div className="relative flex items-start justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-widest text-white/45">
                  {featured.expertise} • {featured.year}
                </span>
                <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-white/50 group-hover:border-white/50 group-hover:text-white transition-all duration-300 flex-shrink-0">
                  <ArrowIcon />
                </div>
              </div>

              {/* Bottom content */}
              <div className="relative mt-auto">
                <h3 className="text-2xl lg:text-3xl font-bold text-white leading-snug mb-6">
                  {featured.title}
                </h3>

                <div className="border-t border-white/10 pt-5 mb-4">
                  <p className="text-[10px] font-semibold uppercase tracking-widest text-white/35 mb-2">
                    {t('result')}
                  </p>
                  <p className="text-4xl font-bold text-[#315EFB] leading-none mb-1.5">
                    {(featured as any).value}
                  </p>
                  {(featured as any).resultLabel && (
                    <p className="text-sm text-white/60">{(featured as any).resultLabel}</p>
                  )}
                </div>

                <p className="text-sm text-white/55 leading-relaxed line-clamp-2 mb-5">
                  {featured.result}
                </p>

                <div className="border-t border-white/10 pt-4 flex flex-wrap gap-2">
                  {featured.tags.slice(0, 2).map((tag) => (
                    <span key={tag} className="text-[11px] bg-white/10 text-white/60 px-3 py-1 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          </AnimateIn>

          {/* Right column */}
          <div className="flex flex-col gap-5">
            {side.map((item, i) => (
              <AnimateIn key={item.slug} delay={i * 0.1 + 0.08} className="flex-1">
                <Link
                  href={p(`/cases/${item.slug}`)}
                  className="group flex flex-col h-full bg-white border border-gray-100 rounded-2xl p-6 hover:border-[#315EFB]/20 hover:shadow-md hover:shadow-blue-50/50 transition-all duration-300"
                >
                  <div className="flex items-start justify-between mb-4">
                    <span className="text-[11px] font-semibold uppercase tracking-widest text-gray-400">
                      {item.expertise} • {item.year}
                    </span>
                    <div className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 group-hover:border-[#315EFB]/40 group-hover:text-[#315EFB] transition-all duration-300 flex-shrink-0">
                      <ArrowIcon />
                    </div>
                  </div>

                  <h3 className="font-bold text-[#0a0a0a] text-lg leading-snug mb-auto group-hover:text-[#315EFB] transition-colors duration-200">
                    {item.title}
                  </h3>

                  <div className="mt-5 pt-4 border-t border-gray-100">
                    <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400 mb-1.5">
                      {t('result')}
                    </p>
                    <p className="text-3xl font-bold text-[#315EFB] leading-none mb-1.5">
                      {(item as any).value}
                    </p>
                    <p className="text-xs text-gray-500">
                      {(item as any).resultLabel ?? item.result}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.tags.slice(0, 2).map((tag) => (
                      <Badge key={tag} variant="gray">{tag}</Badge>
                    ))}
                  </div>
                </Link>
              </AnimateIn>
            ))}
          </div>

        </div>

        {/* CTA */}
        <AnimateIn className="mt-8 flex justify-center">
          <Link
            href={p('/cases')}
            className="flex sm:inline-flex w-full sm:w-auto justify-center items-center gap-2 border border-gray-200 text-[#0a0a0a] text-sm font-semibold px-6 py-3 rounded-lg hover:border-[#315EFB] hover:text-[#315EFB] transition-all duration-200"
          >
            {t('viewAll')}
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </AnimateIn>

      </div>
    </section>
  )
}
