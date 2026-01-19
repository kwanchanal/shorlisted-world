import { setRequestLocale, getTranslations } from 'next-intl/server'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import {
  getDestinationBySlug,
  getDestinationSlugs,
  getItinerariesByDestination,
  getContributorById,
  getLocalizedText,
} from '@/lib/data-loader'
import { DestinationFacts } from '@/components/destinations/DestinationFacts'
import { ShortlistSection } from '@/components/destinations/ShortlistSection'
import { TransportPlaybooksSection } from '@/components/destinations/TransportPlaybooksSection'
import { ItinerariesSection } from '@/components/destinations/ItinerariesSection'
import { ContributorSection } from '@/components/destinations/ContributorSection'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Share2 } from 'lucide-react'
import type { Metadata } from 'next'

export async function generateStaticParams() {
  const slugs = getDestinationSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}): Promise<Metadata> {
  const { locale, slug } = await params
  const destination = getDestinationBySlug(slug)

  if (!destination) {
    return { title: 'Destination Not Found' }
  }

  const name = getLocalizedText(destination.name, locale)
  const tagline = getLocalizedText(destination.tagline, locale)

  return {
    title: name,
    description: tagline,
    openGraph: {
      title: name,
      description: tagline,
      images: [destination.hero_image],
    },
  }
}

export default async function DestinationDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}) {
  const { locale, slug } = await params
  setRequestLocale(locale)

  const destination = getDestinationBySlug(slug)

  if (!destination) {
    notFound()
  }

  const t = await getTranslations('destination')
  const itineraries = getItinerariesByDestination(destination.id)
  const contributor = getContributorById(destination.contributor_id)

  const name = getLocalizedText(destination.name, locale)
  const tagline = getLocalizedText(destination.tagline, locale)
  const overview = getLocalizedText(destination.overview, locale)

  return (
    <article>
      {/* Hero Section */}
      <section className="relative h-[40vh] min-h-[300px] max-h-[500px]">
        <Image
          src={destination.hero_image || '/images/destinations/placeholder.jpg'}
          alt={name}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
          <div className="container-wide">
            <div className="flex items-end justify-between gap-4">
              <div>
                <div className="flex flex-wrap gap-2 mb-3">
                  {destination.filters.vibes.map((vibe) => (
                    <Badge key={vibe} variant="vibe" className="bg-white/90">
                      {vibe}
                    </Badge>
                  ))}
                </div>
                <h1 className="text-white mb-2">{name}</h1>
                <p className="text-white/80 text-lg">{tagline}</p>
              </div>
              <Button variant="secondary" size="icon" className="flex-shrink-0">
                <Share2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <div className="container-wide section-padding">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Overview */}
            <section>
              <h2 className="mb-4">{t('overview')}</h2>
              <div className="prose prose-gray max-w-none">
                {overview.split('\n\n').map((paragraph, index) => (
                  <p key={index} className="text-text-secondary leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>

            {/* Shortlists */}
            <ShortlistSection shortlists={destination.shortlists} locale={locale} />

            {/* Transport Playbooks */}
            <TransportPlaybooksSection
              playbooks={destination.transport_playbooks}
              destinationSlug={destination.slug}
              locale={locale}
            />

            {/* Itineraries */}
            <ItinerariesSection itineraries={itineraries} locale={locale} />
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            {/* Quick Facts */}
            <DestinationFacts facts={destination.facts} />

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
