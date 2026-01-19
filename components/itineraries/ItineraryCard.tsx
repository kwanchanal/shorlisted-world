'use client'

import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/routing'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Calendar, Wallet, ArrowRight } from 'lucide-react'
import { getLocalizedText } from '@/lib/data-loader'
import type { Itinerary } from '@/lib/types'

interface ItineraryCardProps {
  itinerary: Itinerary
  locale: string
}

export function ItineraryCard({ itinerary, locale }: ItineraryCardProps) {
  const t = useTranslations('destination.itineraries')

  const title = getLocalizedText(itinerary.title, locale)
  const description = itinerary.description
    ? getLocalizedText(itinerary.description, locale)
    : null

  const difficultyColors = {
    easy: 'bg-green-100 text-green-700',
    moderate: 'bg-yellow-100 text-yellow-700',
    challenging: 'bg-red-100 text-red-700',
  }

  return (
    <Card className="overflow-hidden">
      <CardContent className="p-4">
        <h4 className="font-semibold text-text-primary mb-2">{title}</h4>

        {description && (
          <p className="text-sm text-text-secondary mb-3 line-clamp-2">{description}</p>
        )}

        <div className="flex flex-wrap gap-2 mb-4">
          <div className="flex items-center gap-1 text-sm text-text-secondary">
            <Calendar className="w-4 h-4 text-accent-green" />
            {t('days', { count: itinerary.duration_days })}
          </div>
          <div className="flex items-center gap-1 text-sm text-text-secondary">
            <Wallet className="w-4 h-4 text-accent-green" />
            {itinerary.budget_band}
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          <Badge className={difficultyColors[itinerary.difficulty]}>
            {itinerary.difficulty}
          </Badge>
          {itinerary.hobbies.slice(0, 2).map((hobby) => (
            <Badge key={hobby} variant="hobby">
              {hobby}
            </Badge>
          ))}
        </div>

        <Button variant="outline" size="sm" className="w-full" asChild>
          <Link
            href={`/destinations/${itinerary.destination_id}/itineraries/${itinerary.id}`}
          >
            {t('view')}
            <ArrowRight className="ml-2 w-4 h-4" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  )
}
