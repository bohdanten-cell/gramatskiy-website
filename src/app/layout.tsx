import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Gramatskiy & Partners — International Law Firm',
    template: '%s | Gramatskiy & Partners',
  },
  description:
    'Boutique international legal firm specializing in corporate law, M&A, and legal-tech solutions.',
  openGraph: {
    title: 'Gramatskiy & Partners — International Law Firm',
    description: 'Modern legal solutions for international business.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-[#0a0a0a]">
        {children}
      </body>
    </html>
  )
}
