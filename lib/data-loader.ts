import { Destination, Itinerary, Contributor, TransportPlaybook } from '@/lib/types'

// Import all destination data
import kohKood from '@/data/destinations/koh-kood.json'
import chiangDao from '@/data/destinations/chiang-dao.json'
import khaoSok from '@/data/destinations/khao-sok.json'

// Import all itinerary data
import kohKood2DayDiving from '@/data/itineraries/koh-kood-2day-diving.json'
import kohKood3DayChill from '@/data/itineraries/koh-kood-3day-chill.json'
import chiangDao2DayNature from '@/data/itineraries/chiang-dao-2day-nature.json'
import khaoSok2DayJungle from '@/data/itineraries/khao-sok-2day-jungle.json'

// Import contributor data
import janeExpatTrat from '@/data/contributors/jane-expat-trat.json'
import markChiangMai from '@/data/contributors/mark-chiang-mai.json'
import somchaiSurat from '@/data/contributors/somchai-surat.json'

const destinations: Record<string, Destination> = {
  'koh-kood': kohKood as Destination,
  'chiang-dao': chiangDao as Destination,
  'khao-sok': khaoSok as Destination,
}

const itineraries: Record<string, Itinerary> = {
  'koh-kood-2day-diving': kohKood2DayDiving as Itinerary,
  'koh-kood-3day-chill': kohKood3DayChill as Itinerary,
  'chiang-dao-2day-nature': chiangDao2DayNature as Itinerary,
  'khao-sok-2day-jungle': khaoSok2DayJungle as Itinerary,
}

const contributors: Record<string, Contributor> = {
  'jane-expat-trat': janeExpatTrat as Contributor,
  'mark-chiang-mai': markChiangMai as Contributor,
  'somchai-surat': somchaiSurat as Contributor,
}

export function getAllDestinations(): Destination[] {
  return Object.values(destinations)
}

export function getDestinationBySlug(slug: string): Destination | undefined {
  return destinations[slug]
}

export function getDestinationSlugs(): string[] {
  return Object.keys(destinations)
}

export function getAllItineraries(): Itinerary[] {
  return Object.values(itineraries)
}

export function getItineraryById(id: string): Itinerary | undefined {
  return itineraries[id]
}

export function getItinerariesByDestination(destinationId: string): Itinerary[] {
  return Object.values(itineraries).filter(
    (itinerary) => itinerary.destination_id === destinationId
  )
}

export function getAllContributors(): Contributor[] {
  return Object.values(contributors)
}

export function getContributorById(id: string): Contributor | undefined {
  return contributors[id]
}

export function getTransportPlaybookById(
  destinationSlug: string,
  transportId: string
): TransportPlaybook | undefined {
  const destination = destinations[destinationSlug]
  if (!destination) return undefined
  return destination.transport_playbooks?.find((tp) => tp.id === transportId)
}

export function getFeaturedDestinations(limit = 3): Destination[] {
  return Object.values(destinations).slice(0, limit)
}

export function filterDestinations(
  destinations: Destination[],
  filters: {
    search?: string
    hobbies?: string[]
    vibes?: string[]
    minDistance?: number
    maxDistance?: number
    difficulty?: string[]
  }
): Destination[] {
  return destinations.filter((dest) => {
    // Search filter
    if (filters.search) {
      const searchLower = filters.search.toLowerCase()
      const nameMatch = Object.values(dest.name).some((name) =>
        name.toLowerCase().includes(searchLower)
      )
      const taglineMatch = Object.values(dest.tagline).some((tagline) =>
        tagline.toLowerCase().includes(searchLower)
      )
      if (!nameMatch && !taglineMatch) return false
    }

    // Hobbies filter
    if (filters.hobbies && filters.hobbies.length > 0) {
      const hasHobby = filters.hobbies.some((hobby) =>
        dest.filters.hobbies.includes(hobby)
      )
      if (!hasHobby) return false
    }

    // Vibes filter
    if (filters.vibes && filters.vibes.length > 0) {
      const hasVibe = filters.vibes.some((vibe) =>
        dest.filters.vibes.includes(vibe)
      )
      if (!hasVibe) return false
    }

    // Distance filter
    if (filters.minDistance !== undefined && dest.filters.distance_km < filters.minDistance) {
      return false
    }
    if (filters.maxDistance !== undefined && dest.filters.distance_km > filters.maxDistance) {
      return false
    }

    // Difficulty filter
    if (filters.difficulty && filters.difficulty.length > 0) {
      if (!filters.difficulty.includes(dest.filters.difficulty)) {
        return false
      }
    }

    return true
  })
}

// Get localized text with fallback
export function getLocalizedText(
  textObj: Record<string, string>,
  locale: string
): string {
  return textObj[locale] || textObj['en'] || textObj['th'] || Object.values(textObj)[0] || ''
}

// Get all transport playbook params for static generation
export function getAllTransportParams(): { slug: string; id: string }[] {
  const params: { slug: string; id: string }[] = []
  for (const [slug, destination] of Object.entries(destinations)) {
    if (destination.transport_playbooks) {
      for (const playbook of destination.transport_playbooks) {
        params.push({ slug, id: playbook.id })
      }
    }
  }
  return params
}

// Get all itinerary params for static generation
export function getAllItineraryParams(): { slug: string; id: string }[] {
  const params: { slug: string; id: string }[] = []
  for (const itinerary of Object.values(itineraries)) {
    const destination = Object.values(destinations).find(d => d.id === itinerary.destination_id)
    if (destination) {
      params.push({ slug: destination.slug, id: itinerary.id })
    }
  }
  return params
}
