import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { getTranslations } from 'next-intl/server'
import AnimateIn from '@/components/ui/AnimateIn'
import SectionLabel from '@/components/ui/SectionLabel'
import { getData } from '@/lib/getData'

interface Props { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  return { title: locale === 'ua' ? 'Адвокати' : 'Advocates' }
}

export default async function AdvocatesPage({ params }: Props) {
  const { locale } = await params
  const t = await getTranslations('advocates')
  const { advocates } = getData(locale)
  const p = (path: string) => (locale === 'en' ? path : `/ua${path}`)

  return (
    <>
      <section className="relative pt-32 pb-20 overflow-hidden min-h-[420px]">
        <Image
          src="/адвокаты.jpg"
          alt=""
          fill
          priority
          className="object-cover lg:object-top"
          style={{ objectPosition: '70% 10%' }}
        />
        <div className="absolute inset-0" style={{ background: 'rgba(6,8,16,0.88)' }} />
        <div className="relative container-wide">
          <AnimateIn>
            <SectionLabel className="mb-4 !text-[#315EFB]">{t('sectionLabel')}</SectionLabel>
            <h1 className="text-5xl lg:text-6xl font-bold text-white tracking-tight leading-tight mb-6">
              {t('headline1')}{' '}{t('headline2')}
            </h1>
            <p className="text-xl text-white/80 max-w-2xl leading-relaxed">{t('pageDesc')}</p>
          </AnimateIn>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-wide">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {advocates.map((person, i) => (
              <AnimateIn key={person.slug} delay={i * 0.05}>
                <Link href={p(`/advocates/${person.slug}`)} className="group">
                  <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-gray-100 mb-3.5">
                    {(person as any).photo ? (
                      <img
                        src={(person as any).photo}
                        alt={person.name}
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-[#eef1ff] to-[#f8f9fc] flex items-center justify-center">
                        <span className="text-3xl font-bold text-[#315EFB]">
                          {person.name.split(' ').map((n: string) => n[0]).join('').slice(0, 2)}
                        </span>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-[#0d1525]/0 group-hover:bg-[#0d1525]/40 transition-all duration-300" />
                    <div className="absolute inset-x-0 bottom-0 p-3 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                      {person.expertise.slice(0, 2).map((e) => (
                        <span key={e} className="inline-block text-[10px] font-medium bg-black/40 text-white px-2 py-0.5 rounded mr-1 mb-1">
                          {e}
                        </span>
                      ))}
                    </div>
                  </div>
                  <p className="font-semibold text-[#0a0a0a] text-sm leading-snug group-hover:text-[#315EFB] transition-colors duration-200">
                    {person.name}
                  </p>
                  <p className="text-xs text-gray-400 mt-0.5 leading-snug">{person.title}</p>
                </Link>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
