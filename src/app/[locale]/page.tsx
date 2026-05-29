import { getTranslations, getLocale } from 'next-intl/server'
import HeroSection from '@/components/sections/HeroSection'
import ExpertisePreview from '@/components/sections/ExpertisePreview'
import AdvocatesSection from '@/components/sections/AdvocatesSection'
import FounderSection from '@/components/sections/FounderSection'
import CasesPreview from '@/components/sections/CasesPreview'
import AwardsSection from '@/components/sections/AwardsSection'
import ProductsPreview from '@/components/sections/ProductsPreview'
import MarketplacePreview from '@/components/sections/MarketplacePreview'
import CtaSection from '@/components/sections/CtaSection'

export default async function HomePage() {
  return (
    <>
      <HeroSection />
      <ExpertisePreview />
      <AdvocatesSection />
      <CasesPreview />
      <AwardsSection />
      <ProductsPreview />
      <MarketplacePreview />
      <CtaSection />
    </>
  )
}
