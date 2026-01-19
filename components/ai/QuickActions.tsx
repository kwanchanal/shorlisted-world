'use client'

import { useTranslations } from 'next-intl'
import { Compass, Palmtree, Mountain, Utensils, Shuffle } from 'lucide-react'

interface QuickActionsProps {
  onSelect?: (action: string) => void
}

const actions = [
  { key: 'beach', icon: Palmtree },
  { key: 'mountain', icon: Mountain },
  { key: 'food', icon: Utensils },
  { key: 'explore', icon: Compass },
  { key: 'surprise', icon: Shuffle },
]

export function QuickActions({ onSelect }: QuickActionsProps) {
  const t = useTranslations('ai.quick_actions')

  return (
    <div className="flex flex-wrap justify-center gap-2 mt-6">
      {actions.map((action) => {
        const Icon = action.icon
        return (
          <button
            key={action.key}
            onClick={() => onSelect?.(action.key)}
            className="
              inline-flex items-center gap-2 px-4 py-2.5
              bg-white/80 backdrop-blur-sm border border-gray-200
              rounded-full text-sm font-medium text-text-secondary
              hover:bg-accent-green-light hover:border-accent-green hover:text-accent-green
              transition-all duration-200 shadow-sm hover:shadow-md
            "
          >
            <Icon className="w-4 h-4" />
            {t(action.key)}
          </button>
        )
      })}
    </div>
  )
}
