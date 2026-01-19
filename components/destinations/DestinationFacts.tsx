'use client'

import { useTranslations } from 'next-intl'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Clock, Bus, Wallet, Sun, Languages } from 'lucide-react'
import type { DestinationFacts as DestinationFactsType } from '@/lib/types'

interface DestinationFactsProps {
  facts: DestinationFactsType
}

export function DestinationFacts({ facts }: DestinationFactsProps) {
  const t = useTranslations('destination')

  const factItems = [
    { icon: Clock, label: t('door_to_door'), value: facts.door_to_door_time },
    { icon: Bus, label: t('transport_type'), value: facts.transport_type },
    { icon: Wallet, label: t('daily_budget'), value: facts.daily_budget },
    { icon: Sun, label: t('best_season'), value: facts.best_season },
    { icon: Languages, label: t('languages'), value: facts.languages.join(', ') },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('quick_facts')}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {factItems.map((item) => {
            const Icon = item.icon
            return (
              <div key={item.label} className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-accent-green-light flex items-center justify-center flex-shrink-0">
                  <Icon className="w-4 h-4 text-accent-green" />
                </div>
                <div>
                  <p className="text-sm text-text-secondary">{item.label}</p>
                  <p className="font-medium text-text-primary">{item.value}</p>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
