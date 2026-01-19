import { setRequestLocale, getTranslations } from 'next-intl/server'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import {
  getContributorById,
  getAllContributors,
  getAllDestinations,
  getLocalizedText,
} from '@/lib/data-loader'
import { DestinationCard } from '@/components/destinations/DestinationCard'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { MapPin, Calendar, ExternalLink } from 'lucide-react'
import type { Metadata } from 'next'

export function generateStaticParams() {
  const contributors = getAllContributors()
  return contributors.map((c) => ({ id: c.id }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; id: string }>
}): Promise<Metadata> {
  const { id } = await params
  const contributor = getContributorById(id)

  if (!contributor) {
    return { title: 'Contributor Not Found' }
  }

  return {
    title: contributor.name,
    description: `Local travel expert: ${contributor.name}`,
  }
}

export default async function ContributorProfilePage({
  params,
}: {
  params: Promise<{ locale: string; id: string }>
}) {
  const { locale, id } = await params
  setRequestLocale(locale)

  const contributor = getContributorById(id)

  if (!contributor) {
    notFound()
  }

  const t = await getTranslations('contributor')

  const bio = getLocalizedText(contributor.bio, locale)
  const allDestinations = getAllDestinations()
  const contributedDestinations = allDestinations.filter((d) =>
    contributor.contributed_destinations.includes(d.id)
  )

  return (
    <article className="section-padding">
      <div className="container-wide">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Profile Card */}
          <aside className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardContent className="pt-6">
                {/* Photo */}
                <div className="relative w-32 h-32 mx-auto rounded-full overflow-hidden mb-4">
                  <Image
                    src={contributor.photo || '/images/contributors/placeholder.jpg'}
                    alt={contributor.name}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Name */}
                <h1 className="text-2xl font-bold text-center mb-2">
                  {contributor.name}
                </h1>

                {/* Years Local */}
                <p className="text-center text-text-secondary mb-4">
                  <Calendar className="w-4 h-4 inline mr-1" />
                  {t('years_local', { count: contributor.years_local })}
                </p>

                {/* Coverage Areas */}
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-text-primary mb-2">
                    {t('coverage')}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {contributor.coverage_areas.map((area) => (
                      <div
                        key={area}
                        className="flex items-center gap-1 text-sm text-text-secondary"
                      >
                        <MapPin className="w-3 h-3 text-accent-green" />
                        {area}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Specialties */}
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-text-primary mb-2">
                    {t('expertise')}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {contributor.specialties.map((specialty) => (
                      <Badge key={specialty} variant="active">
                        {specialty}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Style Tags */}
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-text-primary mb-2">
                    {t('style')}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {contributor.style_tags.map((tag) => (
                      <Badge key={tag} variant="default">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Social Links */}
                {contributor.social && contributor.social.length > 0 && (
                  <div className="border-t border-border pt-4">
                    <div className="flex flex-wrap gap-2">
                      {contributor.social.map((social) => (
                        <Button
                          key={social.platform}
                          variant="outline"
                          size="sm"
                          asChild
                        >
                          <a
                            href={social.url}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {social.platform}
                            <ExternalLink className="ml-1 w-3 h-3" />
                          </a>
                        </Button>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </aside>

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* About */}
            <section>
              <h2 className="mb-4">{t('about')}</h2>
              <div className="prose prose-gray max-w-none">
                {bio.split('\n\n').map((paragraph, index) => (
                  <p key={index} className="text-text-secondary leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>

            {/* Contributions */}
            <section>
              <h2 className="mb-4">{t('contributions')}</h2>
              {contributedDestinations.length > 0 ? (
                <div className="grid md:grid-cols-2 gap-6">
                  {contributedDestinations.map((destination) => (
                    <DestinationCard
                      key={destination.id}
                      destination={destination}
                      locale={locale}
                    />
                  ))}
                </div>
              ) : (
                <p className="text-text-secondary">No contributions yet.</p>
              )}
            </section>
          </div>
        </div>
      </div>
    </article>
  )
}
