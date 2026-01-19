import { setRequestLocale } from 'next-intl/server'
import { DestinationsClient } from '@/components/destinations/DestinationsClient'
import { getAllDestinations } from '@/lib/data-loader'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Destinations',
  description: 'Explore curated travel destinations in Thailand with local knowledge and honest logistics.',
}

export default async function DestinationsPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)

  const destinations = getAllDestinations()

  return <DestinationsClient destinations={destinations} />
}
