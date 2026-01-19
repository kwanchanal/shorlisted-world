'use client'

import { useTranslations, useLocale } from 'next-intl'
import Image from 'next/image'
import { Link } from '@/i18n/routing'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { MapPin, ArrowRight } from 'lucide-react'
import { Contributor } from '@/lib/types'
import { getLocalizedText } from '@/lib/data-loader'

interface FeaturedContributorsProps {
  contributors: Contributor[]
}

export function FeaturedContributors({ contributors }: FeaturedContributorsProps) {
  const t = useTranslations('home.contributors')
  const tContributor = useTranslations('contributor')
  const tDestContributor = useTranslations('destination.contributor')
  const locale = useLocale()

  return (
    <section className="section-padding bg-white">
      <div className="container-wide">
        <div className="text-center mb-12">
          <h2 className="mb-4">{t('title')}</h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            {t('subtitle')}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {contributors.map((contributor) => (
            <Card key={contributor.id} className="overflow-hidden hover:shadow-card-hover transition-shadow">
              <CardContent className="p-6">
                <div className="flex flex-col items-center text-center">
                  {/* Avatar */}
                  <div className="relative w-24 h-24 mb-4">
                    <Image
                      src={contributor.photo}
                      alt={contributor.name}
                      fill
                      className="object-cover rounded-full"
                    />
                  </div>

                  {/* Name */}
                  <h3 className="text-lg font-semibold mb-1">{contributor.name}</h3>

                  {/* Years of experience */}
                  <p className="text-sm text-accent-green mb-3">
                    {tContributor('years_local', { count: contributor.years_local })}
                  </p>

                  {/* Coverage areas */}
                  <div className="flex items-center justify-center gap-1 text-sm text-text-secondary mb-4">
                    <MapPin className="w-4 h-4" />
                    <span>{contributor.coverage_areas.slice(0, 2).join(', ')}</span>
                  </div>

                  {/* Specialties */}
                  <div className="flex flex-wrap justify-center gap-2 mb-4">
                    {contributor.specialties.slice(0, 3).map((specialty) => (
                      <Badge key={specialty} variant="default" className="text-xs">
                        {specialty}
                      </Badge>
                    ))}
                  </div>

                  {/* Bio preview */}
                  <p className="text-sm text-text-secondary line-clamp-2 mb-4">
                    {getLocalizedText(contributor.bio, locale).slice(0, 100)}...
                  </p>

                  {/* View profile link */}
                  <Link
                    href={`/contributors/${contributor.id}`}
                    className="text-accent-green hover:text-accent-green-hover text-sm font-medium inline-flex items-center gap-1"
                  >
                    {tDestContributor('view_profile')}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View all button */}
        <div className="text-center mt-10">
          <Button variant="outline" asChild>
            <Link href="/contributors">
              {t('view_all')}
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
