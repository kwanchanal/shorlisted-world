'use client'

import { useTranslations } from 'next-intl'
import { Badge } from '@/components/ui/badge'
import { X } from 'lucide-react'

interface FilterPillsProps {
  hobbies: string[]
  vibes: string[]
  difficulties: string[]
  selectedHobbies: string[]
  selectedVibes: string[]
  selectedDifficulties: string[]
  onHobbyToggle: (hobby: string) => void
  onVibeToggle: (vibe: string) => void
  onDifficultyToggle: (difficulty: string) => void
  onClearAll: () => void
}

export function FilterPills({
  hobbies,
  vibes,
  difficulties,
  selectedHobbies,
  selectedVibes,
  selectedDifficulties,
  onHobbyToggle,
  onVibeToggle,
  onDifficultyToggle,
  onClearAll,
}: FilterPillsProps) {
  const t = useTranslations('destinations.filters')

  const hasActiveFilters =
    selectedHobbies.length > 0 ||
    selectedVibes.length > 0 ||
    selectedDifficulties.length > 0

  return (
    <div className="space-y-4">
      {/* Hobbies */}
      <div>
        <h4 className="text-sm font-medium text-text-primary mb-2">{t('hobbies')}</h4>
        <div className="flex flex-wrap gap-2">
          {hobbies.map((hobby) => (
            <button
              key={hobby}
              onClick={() => onHobbyToggle(hobby)}
              className="focus:outline-none"
            >
              <Badge
                variant={selectedHobbies.includes(hobby) ? 'active' : 'default'}
                className="cursor-pointer hover:bg-accent-green-light hover:text-accent-green transition-colors"
              >
                {hobby}
              </Badge>
            </button>
          ))}
        </div>
      </div>

      {/* Vibes */}
      <div>
        <h4 className="text-sm font-medium text-text-primary mb-2">{t('vibes')}</h4>
        <div className="flex flex-wrap gap-2">
          {vibes.map((vibe) => (
            <button
              key={vibe}
              onClick={() => onVibeToggle(vibe)}
              className="focus:outline-none"
            >
              <Badge
                variant={selectedVibes.includes(vibe) ? 'active' : 'default'}
                className="cursor-pointer hover:bg-accent-green-light hover:text-accent-green transition-colors"
              >
                {vibe}
              </Badge>
            </button>
          ))}
        </div>
      </div>

      {/* Difficulty */}
      <div>
        <h4 className="text-sm font-medium text-text-primary mb-2">{t('difficulty')}</h4>
        <div className="flex flex-wrap gap-2">
          {difficulties.map((difficulty) => (
            <button
              key={difficulty}
              onClick={() => onDifficultyToggle(difficulty)}
              className="focus:outline-none"
            >
              <Badge
                variant={selectedDifficulties.includes(difficulty) ? 'active' : 'default'}
                className="cursor-pointer hover:bg-accent-green-light hover:text-accent-green transition-colors"
              >
                {difficulty}
              </Badge>
            </button>
          ))}
        </div>
      </div>

      {/* Clear All */}
      {hasActiveFilters && (
        <button
          onClick={onClearAll}
          className="flex items-center gap-1 text-sm text-text-secondary hover:text-accent-green transition-colors"
        >
          <X className="w-4 h-4" />
          Clear all filters
        </button>
      )}
    </div>
  )
}
