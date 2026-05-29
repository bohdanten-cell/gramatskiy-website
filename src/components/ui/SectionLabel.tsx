import { clsx } from 'clsx'

interface SectionLabelProps {
  children: React.ReactNode
  className?: string
  light?: boolean
}

export default function SectionLabel({ children, className, light }: SectionLabelProps) {
  return (
    <div
      className={clsx(
        'inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest',
        light ? 'text-blue-300' : 'text-[#315EFB]',
        className
      )}
    >
      <span className={clsx('w-4 h-px', light ? 'bg-blue-300' : 'bg-[#315EFB]')} />
      {children}
    </div>
  )
}
