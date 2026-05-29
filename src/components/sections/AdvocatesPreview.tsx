import Link from 'next/link'

type Advocate = {
  slug: string
  photo?: string
  name: string
  title: string
  expertise?: string[]
}

type Props = {
  advocates: Advocate[]
  sectionLabel: string
  headline1: string
  headline2: string
  basePath: string
  locale?: string
}

export default function AdvocatesGrid({ advocates, sectionLabel, headline1, headline2, basePath, locale }: Props) {
  return (
    <section className="section-padding bg-white">
      <div className="container-wide">
        {/* Header */}
        <div className="mb-12 lg:mb-16">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#315EFB] mb-3">
            {sectionLabel}
          </p>
          <h2 className="text-3xl lg:text-4xl font-bold text-[#0a0a0a] tracking-tight leading-tight">
            <span className={locale === 'ua' ? 'text-[#0a0a0a]' : 'text-[#315EFB]'}>{headline1}</span>{' '}
            {headline2}
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
          {advocates.slice(0, 4).map((adv) => (
            <Link
              key={adv.slug}
              href={`${basePath}/advocates/${adv.slug}`}
              className="group"
            >
              {/* Photo */}
              <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-gray-100 mb-3.5">
                {adv.photo && (
                  <img
                    src={adv.photo}
                    alt={adv.name}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                )}
                {/* Hover overlay with expertise tags */}
                <div className="absolute inset-0 bg-[#0d1525]/0 group-hover:bg-[#0d1525]/40 transition-all duration-300" />
                <div className="absolute inset-x-0 bottom-0 p-3 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  {adv.expertise?.slice(0, 2).map((e) => (
                    <span key={e} className="inline-block text-[10px] font-medium bg-black/40 text-white px-2 py-0.5 rounded mr-1 mb-1">
                      {e}
                    </span>
                  ))}
                </div>
              </div>

              {/* Name & title */}
              <p className="font-semibold text-[#0a0a0a] text-sm leading-snug group-hover:text-[#315EFB] transition-colors duration-200">
                {adv.name}
              </p>
              <p className="text-xs text-gray-400 mt-0.5 leading-snug">{adv.title}</p>
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-10 flex justify-center">
          <Link
            href={`${basePath}/advocates`}
            className="flex sm:inline-flex w-full sm:w-auto justify-center items-center gap-2 border border-gray-200 text-[#0a0a0a] text-sm font-semibold px-6 py-3 rounded-lg hover:border-[#315EFB] hover:text-[#315EFB] transition-all duration-200"
          >
            Переглянути всіх адвокатів
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  )
}
