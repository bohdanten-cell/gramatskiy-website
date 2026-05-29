'use client'
import { useState } from 'react'
import Link from 'next/link'

interface Item {
  slug: string
  title: string
  short: string
  icon: string
  href?: string
}

interface Props {
  practices: Item[]
  industries: Item[]
  labelPractices: string
  labelIndustries: string
  icons: Record<string, React.ReactNode>
}

export default function ExpertiseTabs({ practices, industries, labelPractices, labelIndustries, icons }: Props) {
  const [active, setActive] = useState<'practices' | 'industries'>('practices')
  const items = active === 'practices' ? practices : industries

  return (
    <section className="section-padding bg-white">
      <div className="container-wide">
        {/* Switcher */}
        <div className="flex mb-10">
          <div className="flex w-full sm:inline-flex sm:w-auto bg-gray-100 rounded-full p-1 gap-1">
            <button
              onClick={() => setActive('practices')}
              className={`flex-1 sm:flex-none px-6 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                active === 'practices'
                  ? 'bg-[#315EFB] text-white shadow-sm'
                  : 'text-gray-500 hover:text-gray-800'
              }`}
            >
              {labelPractices}
            </button>
            <button
              onClick={() => setActive('industries')}
              className={`flex-1 sm:flex-none px-6 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                active === 'industries'
                  ? 'bg-[#315EFB] text-white shadow-sm'
                  : 'text-gray-500 hover:text-gray-800'
              }`}
            >
              {labelIndustries}
            </button>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {items.map((item) =>
            item.href ? (
              <Link
                key={item.slug}
                href={item.href}
                className="group flex flex-col bg-white border border-gray-100 rounded-xl p-5 h-full hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(0,0,0,0.07)] hover:border-[#315EFB]/20 transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-xl bg-[#eef1ff] flex items-center justify-center text-[#315EFB] group-hover:bg-[#315EFB] group-hover:text-white transition-all duration-300 mb-3">
                  {icons[item.icon] ?? icons.Briefcase}
                </div>
                <h3 className="font-semibold text-[#0a0a0a] text-sm leading-snug group-hover:text-[#315EFB] transition-colors duration-200 mb-1.5">
                  {item.title}
                </h3>
                <p className="text-xs text-gray-400 leading-relaxed">{item.short}</p>
              </Link>
            ) : (
              <div
                key={item.slug}
                className="group flex flex-col bg-white border border-gray-100 rounded-xl p-5 h-full hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(0,0,0,0.07)] hover:border-[#315EFB]/20 transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-xl bg-[#eef1ff] flex items-center justify-center text-[#315EFB] group-hover:bg-[#315EFB] group-hover:text-white transition-all duration-300 mb-3">
                  {icons[item.icon] ?? icons.Briefcase}
                </div>
                <h3 className="font-semibold text-[#0a0a0a] text-sm leading-snug mb-1.5">
                  {item.title}
                </h3>
                <p className="text-xs text-gray-400 leading-relaxed">{item.short}</p>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  )
}
