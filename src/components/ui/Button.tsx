'use client'
import Link from 'next/link'
import { clsx } from 'clsx'

type Variant = 'primary' | 'outline' | 'ghost' | 'white'
type Size = 'sm' | 'md' | 'lg'

interface ButtonProps {
  variant?: Variant
  size?: Size
  href?: string
  className?: string
  children: React.ReactNode
  onClick?: () => void
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  external?: boolean
}

const base =
  'inline-flex items-center justify-center gap-2 font-semibold transition-all duration-200 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#315EFB] focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none'

const variants: Record<Variant, string> = {
  primary:
    'bg-[#315EFB] text-white hover:bg-[#2447e6] active:scale-[0.98] shadow-sm shadow-blue-200',
  outline:
    'border border-[#315EFB] text-[#315EFB] hover:bg-[#eef1ff] active:scale-[0.98]',
  ghost:
    'text-[#315EFB] hover:bg-[#eef1ff] active:scale-[0.98]',
  white:
    'bg-white text-[#0a0a0a] hover:bg-gray-50 active:scale-[0.98] shadow-sm',
}

const sizes: Record<Size, string> = {
  sm: 'text-sm px-4 py-2',
  md: 'text-sm px-5 py-2.5',
  lg: 'text-base px-7 py-3.5',
}

export default function Button({
  variant = 'primary',
  size = 'md',
  href,
  className,
  children,
  onClick,
  type = 'button',
  disabled,
  external,
}: ButtonProps) {
  const classes = clsx(base, variants[variant], sizes[size], className)

  if (href) {
    return external ? (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
      </a>
    ) : (
      <Link href={href} className={classes}>
        {children}
      </Link>
    )
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes}>
      {children}
    </button>
  )
}
