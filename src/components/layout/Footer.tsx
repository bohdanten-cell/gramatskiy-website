import Link from 'next/link'
import { getTranslations, getLocale } from 'next-intl/server'

export default async function Footer() {
  const t = await getTranslations('footer')
  const nav = await getTranslations('nav')
  const locale = await getLocale()
  const p = (path: string) => (locale === 'en' ? path : `/ua${path}`)

  const links = {
    'Навігація': [
      { label: nav('advocates'), href: p('/advocates') },
      { label: nav('expertise'), href: p('/expertise') },
      { label: nav('cases'), href: p('/cases') },
      { label: nav('cathedrals'), href: p('/cathedrals') },
    ],
    'Сервіси': [
      { label: 'Абонентський юридичний супровід', href: p('/products/abon') },
      { label: 'Юридичний аудит компанії', href: p('/products/audit360') },
      { label: 'Матеріали', href: p('/marketplace') },
    ],
  }

  return (
    <footer className="bg-[#0a0a0a] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href={p('/')} className="flex items-center gap-3 mb-6">
              <img src="/Logo.svg" alt="Gramatskiy & Partners" className="w-10 h-10 object-contain -mt-2" />
              <div>
                <div className="font-bold text-sm leading-tight tracking-tight text-white">Gramatskiy</div>
                <div className="text-[11px] font-medium tracking-widest leading-tight uppercase text-white/65">& Partners</div>
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">{t('tagline')}</p>
            <div className="mt-6">
              <p className="text-sm text-gray-500 mb-3">Ми в соцмережах:</p>
              <div className="flex gap-3">
                <a
                  href="https://www.facebook.com/GramatskiyAF"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-white/5 hover:bg-[#1877F2] transition-colors flex items-center justify-center text-gray-400 hover:text-white"
                  aria-label="Facebook"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.97h-1.513c-1.491 0-1.956.93-1.956 1.886v2.268h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z"/>
                  </svg>
                </a>
                <a
                  href="https://x.com/GramatskiyAF"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-white/5 hover:bg-[#000000] transition-colors flex items-center justify-center text-gray-400 hover:text-white"
                  aria-label="X (Twitter)"
                >
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.259 5.631L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z"/>
                  </svg>
                </a>
                <a
                  href="https://www.linkedin.com/company/gramatskiy&partners/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-white/5 hover:bg-[#0A66C2] transition-colors flex items-center justify-center text-gray-400 hover:text-white"
                  aria-label="LinkedIn"
                >
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([group, items]) => (
            <div key={group}>
              <div className="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-5">{group}</div>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="text-sm text-gray-400 hover:text-white transition-colors">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contacts */}
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-5">{t('contact')}</div>
            <ul className="space-y-3 text-sm text-gray-400">
              <li>
                <a href="tel:+380444900000" className="hover:text-white transition-colors">+38 (044) 490-00-00</a>
              </li>
              <li>
                <a href="mailto:office@gramatskiy.com" className="hover:text-white transition-colors">office@gramatskiy.com</a>
              </li>
              <li>
                <a href="https://t.me/GramatskiyLaw" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  Telegram: @GramatskiyLaw
                </a>
              </li>
              <li>
                <span>Signal: @Gramatskiy.98</span>
              </li>
              <li className="leading-relaxed">
                Київ, вул. Михайлівська, 16,<br />2–4 поверхи
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-600">
            © {new Date().getFullYear()} Gramatskiy & Partners. {t('rights')}
          </p>
          <div className="flex gap-6 text-sm text-gray-600">
            <Link href={p('/privacy')} className="hover:text-gray-400 transition-colors">{t('privacy')}</Link>
            <Link href={p('/terms')} className="hover:text-gray-400 transition-colors">{t('terms')}</Link>
          </div>
        </div>
      </div>

    </footer>
  )
}
