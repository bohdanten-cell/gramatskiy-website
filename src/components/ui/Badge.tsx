import { clsx } from 'clsx'

type Variant = 'blue' | 'gray' | 'outline'

interface BadgeProps {
  children: React.ReactNode
  variant?: Variant
  className?: string
}

const variants: Record<Variant, string> = {
  blue: 'bg-[#eef1ff] text-[#315EFB]',
  gray: 'bg-gray-100 text-gray-600',
  outline: 'border border-gray-200 text-gray-600',
}

export default function Badge({ children, variant = 'gray', className }: BadgeProps) {
  return (
    <span
      className={clsx(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  )
}
