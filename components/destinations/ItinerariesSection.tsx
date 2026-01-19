'use client'

import { useTranslations } from 'next-intl'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ItineraryCard } from '@/components/itineraries/ItineraryCard'
import type { Itinerary } from '@/lib/types'

interface ItinerariesSectionProps {
  itineraries: Itinerary[]
  locale: string
}

export function ItinerariesSection({ itineraries, locale }: ItinerariesSectionProps) {
  const t = useTranslations('destination.itineraries')

  if (!itineraries || itineraries.length === 0) return null

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('title')}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4 md:grid-cols-2">
          {itineraries.map((itinerary) => (
            <ItineraryCard key={itinerary.id} itinerary={itinerary} locale={locale} />
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
