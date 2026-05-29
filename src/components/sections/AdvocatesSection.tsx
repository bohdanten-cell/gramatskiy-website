import { getLocale, getTranslations } from 'next-intl/server'
import { getData } from '@/lib/getData'
import AdvocatesGrid from './AdvocatesPreview'

export default async function AdvocatesSection() {
  const locale = await getLocale()
  const t = await getTranslations('advocates')
  const { advocates } = getData(locale)
  const basePath = locale === 'en' ? '' : '/ua'

  return (
    <AdvocatesGrid
      advocates={advocates.map((a) => ({
        slug: a.slug,
        photo: (a as any).photo,
        name: a.name,
        title: a.title,
        expertise: a.expertise,
      }))}
      sectionLabel={t('sectionLabel')}
      headline1={t('headline1')}
      headline2={t('headline2')}
      basePath={basePath}
      locale={locale}
    />
  )
}
