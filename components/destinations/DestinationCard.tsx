'use client'

import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/routing'
import Image from 'next/image'
import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Clock, Bus, Wallet, ArrowRight } from 'lucide-react'
import { getLocalizedText } from '@/lib/data-loader'
import type { Destination } from '@/lib/types'

interface DestinationCardProps {
  destination: Destination
  locale: string
}

export function DestinationCard({ destination, locale }: DestinationCardProps) {
  const t = useTranslations('destinations.card')

  const name = getLocalizedText(destination.name, locale)
  const tagline = getLocalizedText(destination.tagline, locale)

  return (
    <Card className="overflow-hidden group">
      <div className="relative h-48 overflow-hidden">
        <Image
          src={destination.hero_image || '/images/destinations/placeholder.jpg'}
          alt={name}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="text-white font-semibold text-lg">{name}</h3>
          <p className="text-white/80 text-sm line-clamp-1">{tagline}</p>
        </div>
      </div>

      <CardContent className="p-4 space-y-3">
        {/* Quick Facts */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm text-text-secondary">
            <Clock className="w-4 h-4 text-accent-green" />
            <span>{destination.facts.door_to_door_time}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-text-secondary">
            <Bus className="w-4 h-4 text-accent-green" />
            <span>{destination.facts.transport_type}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-text-secondary">
            <Wallet className="w-4 h-4 text-accent-green" />
            <span>{destination.facts.daily_budget}</span>
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {destination.filters.hobbies.slice(0, 3).map((hobby) => (
            <Badge key={hobby} variant="hobby" className="text-xs">
              {hobby}
            </Badge>
          ))}
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0">
        <Button variant="outline" className="w-full" asChild>
          <Link href={`/destinations/${destination.slug}`}>
            {t('view_details')}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  )
}
