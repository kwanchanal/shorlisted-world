import { setRequestLocale } from 'next-intl/server'
import { Hero } from '@/components/home/Hero'
import { HowItWorks } from '@/components/home/HowItWorks'
import { FeaturedDestinations } from '@/components/home/FeaturedDestinations'
import { FeaturedContributors } from '@/components/home/FeaturedContributors'
import { getFeaturedDestinations, getAllContributors } from '@/lib/data-loader'

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)

  const featuredDestinations = getFeaturedDestinations(3)
  const contributors = getAllContributors()

  return (
    <>
      <Hero />
      <FeaturedContributors contributors={contributors} />
      <FeaturedDestinations destinations={featuredDestinations} />
      <HowItWorks />
    </>
  )
}
