'use client'

import { useTranslations, useLocale } from 'next-intl'
import { Link } from '@/i18n/routing'
import { Button } from '@/components/ui/button'
import { DestinationCard } from '@/components/destinations/DestinationCard'
import { ArrowRight } from 'lucide-react'
import type { Destination } from '@/lib/types'

interface FeaturedDestinationsProps {
  destinations: Destination[]
}

export function FeaturedDestinations({ destinations }: FeaturedDestinationsProps) {
  const t = useTranslations('home.featured')
  const locale = useLocale()

  return (
    <section className="section-padding">
      <div className="container-wide">
        <div className="flex items-center justify-between mb-8">
          <h2>{t('title')}</h2>
          <Button variant="link" asChild className="hidden sm:flex">
            <Link href="/destinations">
              {t('view_all')}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {destinations.map((destination) => (
            <DestinationCard
              key={destination.id}
              destination={destination}
              locale={locale}
            />
          ))}
        </div>

        <div className="mt-8 text-center sm:hidden">
          <Button asChild>
            <Link href="/destinations">
              {t('view_all')}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
