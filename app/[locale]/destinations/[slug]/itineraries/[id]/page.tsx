import { setRequestLocale, getTranslations } from 'next-intl/server'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import {
  getItineraryById,
  getDestinationBySlug,
  getContributorById,
  getItinerariesByDestination,
  getLocalizedText,
  getAllItineraryParams,
} from '@/lib/data-loader'
import { DayPlan } from '@/components/itineraries/DayPlan'
import { ItineraryCard } from '@/components/itineraries/ItineraryCard'
import { ContributorSection } from '@/components/destinations/ContributorSection'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Calendar, Wallet, Share2, Download } from 'lucide-react'
import type { Metadata } from 'next'

export function generateStaticParams() {
  return getAllItineraryParams()
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string; id: string }>
}): Promise<Metadata> {
  const { locale, id } = await params
  const itinerary = getItineraryById(id)

  if (!itinerary) {
    return { title: 'Itinerary Not Found' }
  }

  const title = getLocalizedText(itinerary.title, locale)

  return {
    title: title,
    description: `${itinerary.duration_days}-day itinerary: ${title}`,
  }
}

export default async function ItineraryDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string; id: string }>
}) {
  const { locale, slug, id } = await params
  setRequestLocale(locale)

  const itinerary = getItineraryById(id)
  const destination = getDestinationBySlug(slug)

  if (!itinerary || !destination) {
    notFound()
  }

  const t = await getTranslations('itinerary')
  const contributor = getContributorById(itinerary.contributor_id)
  const relatedItineraries = getItinerariesByDestination(destination.id).filter(
    (it) => it.id !== itinerary.id
  )

  const title = getLocalizedText(itinerary.title, locale)
  const description = itinerary.description
    ? getLocalizedText(itinerary.description, locale)
    : null
  const destinationName = getLocalizedText(destination.name, locale)

  const difficultyColors = {
    easy: 'bg-green-100 text-green-700',
    moderate: 'bg-yellow-100 text-yellow-700',
    challenging: 'bg-red-100 text-red-700',
  }

  return (
    <article className="section-padding">
      <div className="container-wide">
        {/* Back Link */}
        <Link
          href={`/destinations/${slug}`}
          className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-accent-green mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to {destinationName}
        </Link>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Header */}
            <header>
              <h1 className="mb-4">{title}</h1>

              {description && (
                <p className="text-lg text-text-secondary mb-6">{description}</p>
              )}

              {/* Meta info */}
              <div className="flex flex-wrap gap-4 mb-4">
                <div className="flex items-center gap-2 text-text-secondary">
                  <Calendar className="w-5 h-5 text-accent-green" />
                  <span>
                    {t('duration')}: {itinerary.duration_days}{' '}
                    {itinerary.duration_days === 1 ? 'day' : 'days'}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-text-secondary">
                  <Wallet className="w-5 h-5 text-accent-green" />
                  <span>
                    {t('budget')}: {itinerary.budget_band}
                  </span>
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                <Badge className={difficultyColors[itinerary.difficulty]}>
                  {itinerary.difficulty}
                </Badge>
                {itinerary.hobbies.map((hobby) => (
                  <Badge key={hobby} variant="hobby">
                    {hobby}
                  </Badge>
                ))}
              </div>

              {/* Action buttons */}
              <div className="flex gap-3">
                <Button variant="secondary" size="sm">
                  <Share2 className="w-4 h-4 mr-2" />
                  {t('share')}
                </Button>
                <Button variant="secondary" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  {t('download')}
                </Button>
              </div>
            </header>

            {/* Day Plans */}
            <section className="space-y-6">
              {itinerary.days.map((day) => (
                <DayPlan key={day.day} day={day} locale={locale} />
              ))}
            </section>

            {/* Related Itineraries */}
            {relatedItineraries.length > 0 && (
              <section>
                <h2 className="mb-4">{t('related')}</h2>
                <div className="grid gap-4 md:grid-cols-2">
                  {relatedItineraries.map((related) => (
                    <ItineraryCard
                      key={related.id}
                      itinerary={related}
                      locale={locale}
                    />
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            {/* Quick Summary */}
            <Card>
              <CardHeader>
                <CardTitle>Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm text-text-secondary">{t('duration')}</p>
                  <p className="font-medium">
                    {itinerary.duration_days} {itinerary.duration_days === 1 ? 'day' : 'days'}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-text-secondary">{t('difficulty')}</p>
                  <p className="font-medium capitalize">{itinerary.difficulty}</p>
                </div>
                <div>
                  <p className="text-sm text-text-secondary">{t('budget')}</p>
                  <p className="font-medium">{itinerary.budget_band}</p>
                </div>
              </CardContent>
            </Card>

            {/* Contributor */}
            {contributor && (
              <ContributorSection
                contributor={contributor}
                lastUpdated={destination.last_updated}
                locale={locale}
              />
            )}
          </aside>
        </div>
      </div>
    </article>
  )
}
