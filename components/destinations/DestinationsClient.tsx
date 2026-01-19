'use client'

import { useState, useMemo } from 'react'
import { useTranslations, useLocale } from 'next-intl'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { DestinationCard } from './DestinationCard'
import { FilterPills } from './FilterPills'
import { filterDestinations } from '@/lib/data-loader'
import { Search, SlidersHorizontal } from 'lucide-react'
import type { Destination } from '@/lib/types'

interface DestinationsClientProps {
  destinations: Destination[]
}

export function DestinationsClient({ destinations }: DestinationsClientProps) {
  const t = useTranslations('destinations')
  const locale = useLocale()

  const [search, setSearch] = useState('')
  const [showFilters, setShowFilters] = useState(false)
  const [selectedHobbies, setSelectedHobbies] = useState<string[]>([])
  const [selectedVibes, setSelectedVibes] = useState<string[]>([])
  const [selectedDifficulties, setSelectedDifficulties] = useState<string[]>([])

  // Extract unique filter options
  const allHobbies = useMemo(() => {
    const hobbies = new Set<string>()
    destinations.forEach((d) => d.filters.hobbies.forEach((h) => hobbies.add(h)))
    return Array.from(hobbies).sort()
  }, [destinations])

  const allVibes = useMemo(() => {
    const vibes = new Set<string>()
    destinations.forEach((d) => d.filters.vibes.forEach((v) => vibes.add(v)))
    return Array.from(vibes).sort()
  }, [destinations])

  const allDifficulties = ['easy', 'moderate', 'challenging']

  // Filter destinations
  const filteredDestinations = useMemo(() => {
    return filterDestinations(destinations, {
      search,
      hobbies: selectedHobbies.length > 0 ? selectedHobbies : undefined,
      vibes: selectedVibes.length > 0 ? selectedVibes : undefined,
      difficulty: selectedDifficulties.length > 0 ? selectedDifficulties : undefined,
    })
  }, [destinations, search, selectedHobbies, selectedVibes, selectedDifficulties])

  const toggleHobby = (hobby: string) => {
    setSelectedHobbies((prev) =>
      prev.includes(hobby) ? prev.filter((h) => h !== hobby) : [...prev, hobby]
    )
  }

  const toggleVibe = (vibe: string) => {
    setSelectedVibes((prev) =>
      prev.includes(vibe) ? prev.filter((v) => v !== vibe) : [...prev, vibe]
    )
  }

  const toggleDifficulty = (difficulty: string) => {
    setSelectedDifficulties((prev) =>
      prev.includes(difficulty)
        ? prev.filter((d) => d !== difficulty)
        : [...prev, difficulty]
    )
  }

  const clearAllFilters = () => {
    setSelectedHobbies([])
    setSelectedVibes([])
    setSelectedDifficulties([])
    setSearch('')
  }

  const activeFilterCount =
    selectedHobbies.length + selectedVibes.length + selectedDifficulties.length

  return (
    <div className="section-padding">
      <div className="container-wide">
        <h1 className="mb-8">{t('title')}</h1>

        {/* Search and Filter Toggle */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
            <Input
              placeholder={t('search_placeholder')}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button
            variant={showFilters ? 'default' : 'secondary'}
            onClick={() => setShowFilters(!showFilters)}
            className="sm:w-auto"
          >
            <SlidersHorizontal className="w-4 h-4 mr-2" />
            Filters
            {activeFilterCount > 0 && (
              <span className="ml-2 bg-white text-accent-green rounded-full w-5 h-5 flex items-center justify-center text-xs">
                {activeFilterCount}
              </span>
            )}
          </Button>
        </div>

        {/* Filters */}
        {showFilters && (
          <div className="mb-8 p-4 bg-surface rounded-lg">
            <FilterPills
              hobbies={allHobbies}
              vibes={allVibes}
              difficulties={allDifficulties}
              selectedHobbies={selectedHobbies}
              selectedVibes={selectedVibes}
              selectedDifficulties={selectedDifficulties}
              onHobbyToggle={toggleHobby}
              onVibeToggle={toggleVibe}
              onDifficultyToggle={toggleDifficulty}
              onClearAll={clearAllFilters}
            />
          </div>
        )}

        {/* Results */}
        {filteredDestinations.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDestinations.map((destination) => (
              <DestinationCard
                key={destination.id}
                destination={destination}
                locale={locale}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-text-secondary mb-4">{t('no_results')}</p>
            <Button variant="secondary" onClick={clearAllFilters}>
              {t('clear_filters')}
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
