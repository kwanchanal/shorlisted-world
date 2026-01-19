import { cn } from '@/lib/utils'
import type { PriceRange } from '@/lib/types'

interface PriceAnchorProps {
  range: PriceRange
  className?: string
}

const priceConfig = {
  budget: { label: '$', color: 'text-green-600', bg: 'bg-green-100' },
  mid: { label: '$$', color: 'text-yellow-600', bg: 'bg-yellow-100' },
  high: { label: '$$$', color: 'text-orange-600', bg: 'bg-orange-100' },
}

export function PriceAnchor({ range, className }: PriceAnchorProps) {
  const config = priceConfig[range] || priceConfig.mid

  return (
    <span
      className={cn(
        'inline-flex items-center px-2 py-0.5 rounded text-xs font-medium',
        config.bg,
        config.color,
        className
      )}
    >
      {config.label}
    </span>
  )
}
