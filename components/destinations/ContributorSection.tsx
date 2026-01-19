'use client'

import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/routing'
import Image from 'next/image'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ArrowRight, Calendar } from 'lucide-react'
import { getLocalizedText } from '@/lib/data-loader'
import type { Contributor } from '@/lib/types'

interface ContributorSectionProps {
  contributor: Contributor
  lastUpdated: string
  locale: string
}

export function ContributorSection({
  contributor,
  lastUpdated,
  locale,
}: ContributorSectionProps) {
  const t = useTranslations('destination.contributor')

  const bio = getLocalizedText(contributor.bio, locale)

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('title')}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-start gap-4">
          <div className="relative w-16 h-16 rounded-full overflow-hidden flex-shrink-0">
            <Image
              src={contributor.photo || '/images/contributors/placeholder.jpg'}
              alt={contributor.name}
              fill
              className="object-cover"
            />
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="font-semibold text-text-primary">{contributor.name}</h4>
            <p className="text-sm text-text-secondary line-clamp-2 mb-2">{bio}</p>
            <div className="flex flex-wrap gap-2 mb-3">
              {contributor.specialties.slice(0, 3).map((specialty) => (
                <Badge key={specialty} variant="default">
                  {specialty}
                </Badge>
              ))}
            </div>
            <div className="flex items-center gap-1 text-xs text-text-secondary mb-3">
              <Calendar className="w-3 h-3" />
              {t('last_updated')}: {lastUpdated}
            </div>
            <Button variant="link" size="sm" className="p-0 h-auto" asChild>
              <Link href={`/contributors/${contributor.id}`}>
                {t('view_profile')}
                <ArrowRight className="ml-1 w-3 h-3" />
              </Link>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
