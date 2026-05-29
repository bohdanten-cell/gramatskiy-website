'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { clsx } from 'clsx'
import { useTranslations, useLocale } from 'next-intl'

export default function Navbar() {
  const t = useTranslations('nav')
  const locale = useLocale()
  const pathname = usePathname()
  const router = useRouter()

  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)

  const nav = [
    { label: t('advocates'), href: `/${locale === 'en' ? '' : locale + '/'}advocates` },
    { label: t('expertise'), href: `/${locale === 'en' ? '' : locale + '/'}expertise` },
    { label: t('cases'), href: `/${locale === 'en' ? '' : locale + '/'}cases` },
    { label: t('products'), href: `/${locale === 'en' ? '' : locale + '/'}products` },
    { label: t('marketplace'), href: `/${locale === 'en' ? '' : locale + '/'}marketplace` },
    { label: t('cathedrals'), href: `/${locale === 'en' ? '' : locale + '/'}cathedrals` },
  ]

  const localePath = (path: string) =>
    locale === 'en' ? path : `/${locale}${path}`

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY >= window.innerHeight - 64)
    handler()
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  useEffect(() => {
    setOpen(false)
    setActiveDropdown(null)
  }, [pathname])

  const switchLocale = () => {
    const next = locale === 'en' ? 'ua' : 'en'
    let path = pathname
    if (path.startsWith('/ua')) path = path.slice(3) || '/'
    const newPath = next === 'en' ? path : `/ua${path}`
    router.push(newPath)
  }

  const isActive = (href: string) => {
    const clean = href.replace('/ua', '') || '/'
    const currentClean = pathname.replace('/ua', '') || '/'
    return clean !== '/' && currentClean.startsWith(clean)
  }

  const glass = 'bg-[#06090f] border-b border-white/10'

  const logoName = 'text-white'
  const logoSub  = 'text-white/65'
  const linkBase = 'text-white/75 hover:text-white hover:bg-white/10'
  const linkActive = 'text-white bg-white/15'
  const menuBtn  = 'text-white/80 hover:bg-white/10'

  return (
    <>
    <header className={clsx('fixed top-0 inset-x-0 z-50 transition-all duration-500', glass)}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link href={localePath('/')} className="flex items-center gap-3 flex-shrink-0">
            <img src="/Logo.svg" alt="Gramatskiy & Partners" className="w-10 h-10 object-contain -mt-2" />
            <div>
              <div className={clsx('font-bold text-sm leading-tight tracking-tight transition-colors duration-500', logoName)}>
                Gramatskiy
              </div>
              <div className={clsx('text-[11px] font-medium tracking-widest leading-tight uppercase transition-colors duration-500', logoSub)}>
                & Partners
              </div>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-0.5">
            {nav.map((item) => (
              <div key={item.href} className="relative">
                <Link
                  href={item.href}
                  className={clsx(
                    'px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 flex items-center gap-1',
                    isActive(item.href) ? linkActive : linkBase
                  )}
                >
                  {item.label}
                </Link>
              </div>
            ))}
          </nav>

          {/* Right: contact icons + phone */}
          <div className="hidden lg:flex items-center gap-4">

            {/* Language switcher */}
            <div className="relative group/lang">
              <button className="flex items-center gap-1.5 px-3 py-2 rounded-md text-sm font-medium text-white/75 hover:text-white hover:bg-white/10 transition-all duration-200">
                <span>{locale === 'en' ? '🇬🇧' : '🇺🇦'}</span>
                {locale === 'en' ? 'EN' : 'UA'}
                <svg className="w-3 h-3 opacity-50 transition-transform duration-200 group-hover/lang:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7"/>
                </svg>
              </button>
              <div className="absolute top-full left-0 mt-1.5 w-28 bg-[#0f1420] border border-white/10 rounded-xl shadow-2xl overflow-hidden opacity-0 invisible group-hover/lang:opacity-100 group-hover/lang:visible transition-all duration-200 z-50">
                <button onClick={switchLocale} className={clsx('w-full flex items-center gap-2.5 px-3.5 py-2.5 text-sm font-medium transition-colors', locale === 'en' ? 'text-white' : 'text-white/45 hover:text-white hover:bg-white/5')}>
                  <span>🇬🇧</span> EN
                  {locale === 'en' && <span className="ml-auto w-1.5 h-1.5 rounded-full bg-[#315EFB]" />}
                </button>
                <button onClick={switchLocale} className={clsx('w-full flex items-center gap-2.5 px-3.5 py-2.5 text-sm font-medium transition-colors', locale === 'ua' ? 'text-white' : 'text-white/45 hover:text-white hover:bg-white/5')}>
                  <span>🇺🇦</span> UA
                  {locale === 'ua' && <span className="ml-auto w-1.5 h-1.5 rounded-full bg-[#315EFB]" />}
                </button>
                <div className="w-full flex items-center gap-2.5 px-3.5 py-2.5 text-sm font-medium text-white/20 cursor-not-allowed border-t border-white/5">
                  <span>🇷🇺</span> RU
                  <span className="ml-auto text-[10px] text-white/20">скоро</span>
                </div>
              </div>
            </div>

            <div className="w-px h-5 bg-white/15" />

            {/* Contact icons */}
            <div className="flex items-center gap-2">
              <div className="relative group/tip">
                <a href="mailto:office@gramatskiy.com" className="w-9 h-9 rounded-xl bg-[#315EFB] hover:bg-[#2447e6] flex items-center justify-center text-white transition-all duration-200">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.7}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                  </svg>
                </a>
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 px-2.5 py-1.5 bg-[#0a0a0a] text-white text-xs font-medium rounded-lg whitespace-nowrap opacity-0 group-hover/tip:opacity-100 transition-opacity duration-200 pointer-events-none">
                  office@gramatskiy.com
                  <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-[#0a0a0a] rotate-45" />
                </div>
              </div>
              <div className="relative group/tip">
                <a href="https://t.me/GramatskiyLaw" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-xl bg-[#229ED9] hover:bg-[#1a8bbf] flex items-center justify-center text-white transition-all duration-200">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
                  </svg>
                </a>
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 px-2.5 py-1.5 bg-[#0a0a0a] text-white text-xs font-medium rounded-lg whitespace-nowrap opacity-0 group-hover/tip:opacity-100 transition-opacity duration-200 pointer-events-none">
                  Telegram: @GramatskiyLaw
                  <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-[#0a0a0a] rotate-45" />
                </div>
              </div>
              <div className="relative group/tip">
                <a href="https://signal.me/#p/@Gramatskiy.98" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-xl bg-[#3A76F0] hover:bg-[#2c5ee8] flex items-center justify-center transition-all duration-200">
                  <img src="/Signal.svg" alt="Signal" className="w-4 h-4 brightness-0 invert" />
                </a>
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 px-2.5 py-1.5 bg-[#0a0a0a] text-white text-xs font-medium rounded-lg whitespace-nowrap opacity-0 group-hover/tip:opacity-100 transition-opacity duration-200 pointer-events-none">
                  Signal: @Gramatskiy.98
                  <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-[#0a0a0a] rotate-45" />
                </div>
              </div>
            </div>

            <div className="w-px h-5 bg-white/15" />

            {/* Phone */}
            <a href="tel:+380445811551" className="text-sm font-semibold tracking-wide text-white/80 hover:text-white transition-colors duration-200">
              +380 (44) 581-15-51
            </a>


          </div>

          {/* Mobile menu button */}

          <button
            onClick={() => setOpen(!open)}
            className={clsx('lg:hidden p-2 rounded-md transition-colors', menuBtn)}
            aria-label="Toggle menu"
          >
            {open ? (
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

    </header>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden fixed inset-x-0 top-16 bottom-0 bg-[#06090f] overflow-y-auto z-40">
          <div className="px-4 py-4 space-y-1 min-h-full">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={clsx(
                  'flex items-center justify-between px-4 py-3.5 rounded-xl text-sm font-semibold border transition-colors',
                  isActive(item.href)
                    ? 'text-[#315EFB] bg-[#315EFB]/10 border-[#315EFB]/20'
                    : 'text-white/85 bg-white/5 border-white/8 hover:bg-white/10 hover:border-white/15'
                )}
              >
                {item.label}
                <svg className="w-4 h-4 opacity-30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/>
                </svg>
              </Link>
            ))}

            {/* Contacts */}
            <div className="pt-3 border-t border-white/10">
              <p className="px-3 text-[10px] font-semibold uppercase tracking-widest text-white/25 mb-2">Контакти</p>
              <a href="tel:+380445811551" className="flex items-center gap-3 px-3 py-2.5 rounded-md text-sm text-white/70 hover:text-white hover:bg-white/8 transition-colors">
                <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                </svg>
                +380 (44) 581-15-51
              </a>
              <a href="mailto:office@gramatskiy.com" className="flex items-center gap-3 px-3 py-2.5 rounded-md text-sm text-white/70 hover:text-white hover:bg-white/8 transition-colors">
                <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                </svg>
                office@gramatskiy.com
              </a>
              <div className="flex gap-2 px-2 mt-2">
                <a href="https://t.me/GramatskiyLaw" target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg bg-[#229ED9]/15 text-[#229ED9] text-sm font-medium hover:bg-[#229ED9]/25 transition-colors">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
                  </svg>
                  Telegram
                </a>
                <a href="https://signal.me/#p/@Gramatskiy.98" target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg bg-[#3A76F0]/15 text-[#3A76F0] text-sm font-medium hover:bg-[#3A76F0]/25 transition-colors">
                  <img src="/Signal.svg" alt="Signal" className="w-4 h-4" style={{filter: 'invert(40%) sepia(90%) saturate(500%) hue-rotate(200deg)'}} />
                  Signal
                </a>
              </div>
              <div className="flex items-start gap-3 px-3 py-2.5 mt-1 rounded-md">
                <svg className="w-4 h-4 flex-shrink-0 text-white/30 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                </svg>
                <p className="text-sm text-white/50 leading-relaxed">
                  Київ, вул. Михайлівська, 16, 2-4 поверхи
                </p>
              </div>
            </div>

            {/* Language switcher — bottom */}
            <div className="pt-3 border-t border-white/10">
              <p className="px-3 text-[10px] font-semibold uppercase tracking-widest text-white/25 mb-2">Мова</p>
              <MobileLangDropdown locale={locale} switchLocale={switchLocale} />
            </div>

          </div>
        </div>
      )}
    </>
  )
}

function MobileLangDropdown({ locale, switchLocale }: { locale: string; switchLocale: () => void }) {
  const [open, setOpen] = useState(false)
  const current = locale === 'en' ? { flag: '🇬🇧', label: 'English' } : { flag: '🇺🇦', label: 'Українська' }
  const other   = locale === 'en' ? { flag: '🇺🇦', label: 'Українська' } : { flag: '🇬🇧', label: 'English' }

  return (
    <div className="px-1">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-3.5 py-3 rounded-lg bg-white/5 border border-white/10 text-sm font-medium text-white transition-colors"
      >
        <span className="flex items-center gap-2.5">
          <span>{current.flag}</span>
          {current.label}
        </span>
        <svg className={clsx('w-4 h-4 text-white/40 transition-transform duration-200', open && 'rotate-180')} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7"/>
        </svg>
      </button>
      {open && (
        <>
          <button
            onClick={() => { setOpen(false); switchLocale() }}
            className="w-full flex items-center gap-2.5 px-3.5 py-3 mt-1 rounded-lg bg-white/5 border border-white/10 text-sm font-medium text-white/55 hover:text-white transition-colors"
          >
            <span>{other.flag}</span>
            {other.label}
          </button>
          <div className="w-full flex items-center gap-2.5 px-3.5 py-3 mt-1 rounded-lg bg-white/5 border border-white/10 text-sm font-medium text-white/20 cursor-not-allowed">
            <span>🇷🇺</span> Русский
            <span className="ml-auto text-[10px] text-white/20">скоро</span>
          </div>
        </>
      )}
    </div>
  )
}
