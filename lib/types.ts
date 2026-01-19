export type LocalizedText = {
  en?: string
  th?: string
  zh?: string
  fr?: string
  ru?: string
}

export type PriceRange = 'budget' | 'mid' | 'high'

export interface ShortlistItem {
  id: string
  name: LocalizedText
  description: LocalizedText
  price_range: PriceRange
  watch_out?: LocalizedText
  map_link?: string
  image?: string
}

export interface TransportStep {
  order: number
  title: LocalizedText
  description: LocalizedText
  duration: string
  cost?: string
  tips?: LocalizedText
}

export interface TransportPlaybook {
  id: string
  title: LocalizedText
  type: 'public' | 'private' | 'ferry' | 'flight' | 'mixed'
  total_time: string
  total_cost: string
  steps: TransportStep[]
  last_mile?: LocalizedText
  buffer_recommendation?: string
  pro_tips?: LocalizedText[]
}

export interface DestinationFacts {
  door_to_door_time: string
  transport_type: string
  daily_budget: string
  best_season: string
  languages: string[]
}

export interface DestinationFilters {
  hobbies: string[]
  vibes: string[]
  distance_km: number
  difficulty: 'easy' | 'moderate' | 'challenging'
}

export interface Shortlists {
  eat: ShortlistItem[]
  stay: ShortlistItem[]
  do: ShortlistItem[]
  cafes?: ShortlistItem[]
  hidden_gems?: ShortlistItem[]
}

export interface Destination {
  id: string
  slug: string
  name: LocalizedText
  tagline: LocalizedText
  hero_image: string
  overview: LocalizedText
  facts: DestinationFacts
  shortlists: Shortlists
  transport_playbooks: TransportPlaybook[]
  itineraries: string[]
  contributor_id: string
  last_updated: string
  filters: DestinationFilters
}

export interface ItineraryActivity {
  time: string
  title: LocalizedText
  description: LocalizedText
  price_estimate?: string
  map_link?: string
  warnings?: LocalizedText[]
  image?: string
}

export interface ItineraryDay {
  day: number
  title?: LocalizedText
  activities: ItineraryActivity[]
}

export interface Itinerary {
  id: string
  destination_id: string
  title: LocalizedText
  description?: LocalizedText
  duration_days: number
  difficulty: 'easy' | 'moderate' | 'challenging'
  budget_band: string
  hobbies: string[]
  days: ItineraryDay[]
  contributor_id: string
}

export interface ContributorSocial {
  platform: string
  url: string
}

export interface Contributor {
  id: string
  name: string
  photo: string
  bio: LocalizedText
  years_local: number
  specialties: string[]
  coverage_areas: string[]
  style_tags: string[]
  contributed_destinations: string[]
  social?: ContributorSocial[]
}
