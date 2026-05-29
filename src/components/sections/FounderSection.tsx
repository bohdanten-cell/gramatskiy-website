import { getLocale } from 'next-intl/server'
import AnimateIn from '@/components/ui/AnimateIn'
import SectionLabel from '@/components/ui/SectionLabel'

export default async function FounderSection() {
  const locale = await getLocale()
  const isUa = locale === 'ua'

  const content = isUa
    ? {
        label: 'Від засновника',
        quote: 'У юридичному бізнесі компетентність та репутація не створюються за один день. Ми будували цю фірму 27 років — справа за справою, клієнт за клієнтом. Наш принцип незмінний: захист інтересів клієнта понад усе.',
        name: 'Ернест Грамацький',
        title: 'Президент, адвокат, канд. юр. наук',
        bio: 'Засновник АФ «Грамацький і Партнери». Закінчив з відзнакою юридичний факультет КНУ імені Тараса Шевченка (1995), кандидат юридичних наук (2004). Доцент КНУ з 1998 року.',
        credentials: ['The Legal 500 EMEA 2014–2020', 'Best Lawyers in Ukraine 2017–2021', 'Топ-100 юристів України 2014–2020'],
      }
    : {
        label: 'From the Founder',
        quote: 'In the legal business, competence and reputation are not built overnight. We have built this firm over 27 years — case by case, client by client. Our principle remains unchanged: the client\'s interests above all else.',
        name: 'Ernest Gramatskiy',
        title: 'President, Attorney at Law, PhD in Law',
        bio: 'Founder of Gramatskiy & Partners. Graduated with honours from the Law Faculty of Taras Shevchenko National University of Kyiv (1995), PhD in Law (2004). Associate Professor at KNU since 1998.',
        credentials: ['The Legal 500 EMEA 2014–2020', 'Best Lawyers in Ukraine 2017–2021', 'Top 100 Ukrainian Lawyers 2014–2020'],
      }

  return (
    <section className="section-padding bg-white">
      <div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-stretch">

          {/* Photo */}
          <AnimateIn className="flex justify-center lg:justify-start lg:h-full">
            <div className="relative w-full max-w-sm lg:max-w-none lg:h-full">
              <div className="h-full min-h-[480px] rounded-2xl overflow-hidden bg-gray-100">
                <img
                  src="/ernest-gramatskiy.png"
                  alt={content.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              {/* Floating credentials card */}
              <div className="absolute -bottom-5 -right-5 bg-white rounded-xl shadow-xl border border-gray-100 px-5 py-4">
                <div className="text-2xl font-bold text-[#0a0a0a] leading-none">27+</div>
                <div className="text-xs text-gray-500 mt-1">{isUa ? 'років практики' : 'years of practice'}</div>
              </div>
            </div>
          </AnimateIn>

          {/* Content */}
          <AnimateIn delay={0.12} className="flex flex-col">
            <SectionLabel className="mb-6">{content.label}</SectionLabel>

            {/* Quote mark */}
            <div className="text-[#315EFB] text-6xl font-serif leading-none mb-4 select-none" aria-hidden="true">"</div>

            <blockquote className="text-[#0a0a0a] text-xl lg:text-2xl font-medium leading-relaxed mb-8">
              {content.quote}
            </blockquote>

            <p className="text-gray-500 text-sm leading-relaxed mb-8">
              {content.bio}
            </p>

            <div className="w-10 h-px bg-gray-200 mb-6" />

            <div className="mb-6">
              <div className="font-bold text-[#0a0a0a] text-lg">{content.name}</div>
              <div className="text-gray-500 text-sm mt-0.5">{content.title}</div>
            </div>

            <div className="flex flex-wrap gap-2">
              {content.credentials.map((c) => (
                <span
                  key={c}
                  className="text-[11px] font-semibold text-[#315EFB] bg-[#315EFB]/8 px-3 py-1.5 rounded-full"
                >
                  {c}
                </span>
              ))}
            </div>
          </AnimateIn>

        </div>
      </div>
    </section>
  )
}
