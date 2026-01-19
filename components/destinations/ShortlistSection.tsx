'use client'

import { useTranslations } from 'next-intl'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { PriceAnchor } from '@/components/shared/PriceAnchor'
import { MapPin, AlertTriangle, ExternalLink } from 'lucide-react'
import { getLocalizedText } from '@/lib/data-loader'
import type { Shortlists, ShortlistItem } from '@/lib/types'

interface ShortlistSectionProps {
  shortlists: Shortlists
  locale: string
}

function ShortlistItemCard({
  item,
  locale,
}: {
  item: ShortlistItem
  locale: string
}) {
  const t = useTranslations('destination')

  const name = getLocalizedText(item.name, locale)
  const description = getLocalizedText(item.description, locale)
  const watchOut = item.watch_out ? getLocalizedText(item.watch_out, locale) : null

  return (
    <div className="p-4 border border-border rounded-lg hover:shadow-sm transition-shadow">
      <div className="flex items-start justify-between gap-2 mb-2">
        <h4 className="font-medium text-text-primary">{name}</h4>
        <PriceAnchor range={item.price_range} />
      </div>

      <p className="text-sm text-text-secondary mb-3">{description}</p>

      {watchOut && (
        <div className="flex items-start gap-2 p-2 bg-warning/10 rounded text-sm mb-3">
          <AlertTriangle className="w-4 h-4 text-warning flex-shrink-0 mt-0.5" />
          <div>
            <span className="font-medium text-warning">{t('watch_out')}: </span>
            <span className="text-text-secondary">{watchOut}</span>
          </div>
        </div>
      )}

      {item.map_link && (
        <a
          href={item.map_link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-sm text-accent-green hover:underline"
        >
          <MapPin className="w-3 h-3" />
          View on map
          <ExternalLink className="w-3 h-3" />
        </a>
      )}
    </div>
  )
}

export function ShortlistSection({ shortlists, locale }: ShortlistSectionProps) {
  const t = useTranslations('destination.shortlists')

  const tabs = [
    { id: 'eat', label: t('eat'), items: shortlists.eat },
    { id: 'stay', label: t('stay'), items: shortlists.stay },
    { id: 'do', label: t('do'), items: shortlists.do },
    ...(shortlists.cafes ? [{ id: 'cafes', label: t('cafes'), items: shortlists.cafes }] : []),
    ...(shortlists.hidden_gems
      ? [{ id: 'hidden_gems', label: t('hidden_gems'), items: shortlists.hidden_gems }]
      : []),
  ].filter((tab) => tab.items && tab.items.length > 0)

  if (tabs.length === 0) return null

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('title')}</CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue={tabs[0]?.id}>
          <TabsList className="mb-4 flex-wrap h-auto gap-1">
            {tabs.map((tab) => (
              <TabsTrigger key={tab.id} value={tab.id}>
                {tab.label} ({tab.items?.length || 0})
              </TabsTrigger>
            ))}
          </TabsList>

          {tabs.map((tab) => (
            <TabsContent key={tab.id} value={tab.id}>
              <div className="grid gap-4 md:grid-cols-2">
                {tab.items?.map((item) => (
                  <ShortlistItemCard key={item.id} item={item} locale={locale} />
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </CardContent>
    </Card>
  )
}
