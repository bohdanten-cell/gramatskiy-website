import Link from 'next/link'

export const categoryMeta: Record<string, { color: string; bg: string; badgeBg: string; icon: string }> = {
  Guide:      { color: '#315EFB', bg: 'from-[#0d1525] to-[#162040]', badgeBg: '#315EFB18', icon: 'book' },
  Посібник:   { color: '#315EFB', bg: 'from-[#0d1525] to-[#162040]', badgeBg: '#315EFB18', icon: 'book' },
  Documents:  { color: '#16a34a', bg: 'from-[#051a0d] to-[#0a2d18]', badgeBg: '#16a34a18', icon: 'files' },
  Документи:  { color: '#16a34a', bg: 'from-[#051a0d] to-[#0a2d18]', badgeBg: '#16a34a18', icon: 'files' },
  Templates:  { color: '#0891b2', bg: 'from-[#021a1f] to-[#042d35]', badgeBg: '#0891b218', icon: 'template' },
  Шаблони:    { color: '#0891b2', bg: 'from-[#021a1f] to-[#042d35]', badgeBg: '#0891b218', icon: 'template' },
  Checklists: { color: '#7c3aed', bg: 'from-[#0f0520] to-[#1a0a35]', badgeBg: '#7c3aed18', icon: 'checklist' },
  Чеклисти:   { color: '#7c3aed', bg: 'from-[#0f0520] to-[#1a0a35]', badgeBg: '#7c3aed18', icon: 'checklist' },
}

export const SmallIcon = ({ type }: { type: string }) => {
  if (type === 'book') return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
    </svg>
  )
  if (type === 'files') return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15.5 2H8.6c-.4 0-.8.2-1.1.5-.3.3-.5.7-.5 1.1v12.8c0 .4.2.8.5 1.1.3.3.7.5 1.1.5h9.8c.4 0 .8-.2 1.1-.5.3-.3.5-.7.5-1.1V6.5L15.5 2z"/>
      <path d="M3 7.6v12.8c0 .4.2.8.5 1.1.3.3.7.5 1.1.5h9.8"/><path d="M15 2v5h5"/>
    </svg>
  )
  if (type === 'template') return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/>
    </svg>
  )
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>
    </svg>
  )
}

export const LargeBgIcon = ({ type }: { type: string }) => {
  if (type === 'book') return (
    <svg width="140" height="140" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>
    </svg>
  )
  if (type === 'files') return (
    <svg width="140" height="140" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>
      <line x1="12" y1="11" x2="12" y2="17"/><line x1="9" y1="14" x2="15" y2="14"/>
    </svg>
  )
  if (type === 'checklist') return (
    <svg width="140" height="140" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/>
      <path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/>
      <path d="M7 21h10"/><path d="M12 3v18"/>
      <path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>
    </svg>
  )
  return (
    <svg width="140" height="140" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.6" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
    </svg>
  )
}

interface MarketplaceItem {
  slug: string
  category: string
  title: string
  features: string[]
  price: string
  tagline?: string
}

interface Props {
  item: MarketplaceItem
  index: number
  href: string
  viewDetailsLabel: string
}

export default function MarketplaceCard({ item, index, href, viewDetailsLabel }: Props) {
  const meta = categoryMeta[item.category] ?? categoryMeta['Посібник']
  return (
    <Link
      href={href}
      className="group flex flex-col h-full bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-gray-100 hover:border-gray-200 transition-all duration-300"
    >
      {/* Cover */}
      <div className={`relative bg-gradient-to-br ${meta.bg} h-32 sm:h-28 flex-shrink-0 overflow-hidden`}>
        <svg className="absolute inset-0 w-full h-full opacity-[0.05]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id={`grid-${index}`} x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="white" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#grid-${index})`} />
        </svg>
        <div className="absolute -right-4 -bottom-4 opacity-15" style={{ color: meta.color }}>
          <LargeBgIcon type={meta.icon} />
        </div>
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-28 h-28 rounded-full blur-3xl opacity-25"
          style={{ background: meta.color }}
        />
        <div
          className="absolute top-4 left-4 w-12 h-12 rounded-xl flex items-center justify-center"
          style={{ background: `${meta.color}25`, color: meta.color }}
        >
          <SmallIcon type={meta.icon} />
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-col flex-1 p-5">
        <span
          className="self-start text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full mb-3"
          style={{ background: meta.badgeBg, color: meta.color }}
        >
          {item.category}
        </span>
        <h3 className="font-bold text-[#0a0a0a] text-base leading-snug mb-2 group-hover:text-[#315EFB] transition-colors">
          {item.title}
        </h3>
        {item.tagline && (
          <p className="text-xs text-gray-400 leading-relaxed mb-4">{item.tagline}</p>
        )}
        <ul className="space-y-1.5 flex-1 mb-4">
          {item.features.slice(0, 3).map((f) => (
            <li key={f} className="flex items-start gap-2 text-xs text-gray-500">
              <span
                className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                style={{ background: meta.color }}
              >
                <svg className="w-2.5 h-2.5" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </span>
              <span className="leading-tight">{f}</span>
            </li>
          ))}
        </ul>
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <span className="text-base font-bold text-[#0a0a0a]">{item.price}</span>
          <span className="text-xs font-semibold text-[#315EFB] flex items-center gap-1 group-hover:gap-2 transition-all">
            {viewDetailsLabel}
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </span>
        </div>
      </div>
    </Link>
  )
}
