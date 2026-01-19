'use client'

import { useTranslations } from 'next-intl'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { AlertTriangle, MapPin, ExternalLink, Clock } from 'lucide-react'
import { getLocalizedText } from '@/lib/data-loader'
import type { ItineraryDay } from '@/lib/types'

interface DayPlanProps {
  day: ItineraryDay
  locale: string
}

export function DayPlan({ day, locale }: DayPlanProps) {
  const t = useTranslations('itinerary')

  const dayTitle = day.title ? getLocalizedText(day.title, locale) : null

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <span className="w-8 h-8 bg-accent-green text-white rounded-full flex items-center justify-center text-sm font-bold">
            {day.day}
          </span>
          <span>
            {t('day', { number: day.day })}
            {dayTitle && <span className="text-text-secondary font-normal ml-2">— {dayTitle}</span>}
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-border" />

          <div className="space-y-6">
            {day.activities.map((activity, index) => {
              const title = getLocalizedText(activity.title, locale)
              const description = getLocalizedText(activity.description, locale)

              return (
                <div key={index} className="relative pl-10">
                  {/* Timeline dot */}
                  <div className="absolute left-2.5 w-3 h-3 bg-accent-green rounded-full border-2 border-white" />

                  <div className="p-4 bg-surface rounded-lg">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div>
                        <div className="flex items-center gap-2 text-sm text-accent-green mb-1">
                          <Clock className="w-3 h-3" />
                          {activity.time}
                        </div>
                        <h4 className="font-medium text-text-primary">{title}</h4>
                      </div>
                      {activity.price_estimate && (
                        <span className="text-sm font-medium text-text-secondary">
                          {activity.price_estimate}
                        </span>
                      )}
                    </div>

                    <p className="text-sm text-text-secondary mb-3">{description}</p>

                    {/* Warnings */}
                    {activity.warnings && activity.warnings.length > 0 && (
                      <div className="space-y-2 mb-3">
                        {activity.warnings.map((warning, wIndex) => {
                          const warningText = getLocalizedText(warning, locale)
                          return (
                            <div
                              key={wIndex}
                              className="flex items-start gap-2 p-2 bg-warning/10 rounded text-sm"
                            >
                              <AlertTriangle className="w-4 h-4 text-warning flex-shrink-0 mt-0.5" />
                              <div>
                                <span className="font-medium text-warning">{t('warnings')}: </span>
                                <span className="text-text-secondary">{warningText}</span>
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    )}

                    {activity.map_link && (
                      <a
                        href={activity.map_link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm text-accent-green hover:underline"
                      >
                        <MapPin className="w-3 h-3" />
                        {t('map_link')}
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
