import { clsx } from 'clsx'

type BadgeVariant = 'gold' | 'mist' | 'surface' | 'emerald' | 'crimson'

interface BadgeProps {
  children: React.ReactNode
  variant?: BadgeVariant
  className?: string
}

const variantStyles: Record<BadgeVariant, string> = {
  gold: 'bg-gold-subtle text-gold border-gold/20',
  mist: 'bg-surface text-mist border-border',
  surface: 'bg-surface text-smoke border-border',
  emerald: 'bg-emerald/20 text-green-400 border-green-800/30',
  crimson: 'bg-crimson/20 text-red-400 border-red-800/30',
}

export function Badge({ children, variant = 'mist', className }: BadgeProps) {
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border',
        variantStyles[variant],
        className
      )}
    >
      {children}
    </span>
  )
}
