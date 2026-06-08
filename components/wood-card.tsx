import { cn } from '@/lib/utils'

type WoodVariant = 'oak' | 'birch' | 'walnut' | 'light'

interface WoodCardProps {
  children: React.ReactNode
  variant?: WoodVariant
  className?: string
}

const variantClasses: Record<WoodVariant, string> = {
  light: 'wood-card',
  oak: 'wood-card-oak',
  birch: 'wood-card-birch',
  walnut: 'wood-card-walnut',
}

export function WoodCard({ children, variant = 'light', className }: WoodCardProps) {
  return (
    <div className={cn(
      'rounded-xl p-6',
      variantClasses[variant],
      className
    )}>
      {children}
    </div>
  )
}
