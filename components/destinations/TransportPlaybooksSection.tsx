'use client'

import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/routing'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { TransportTag } from '@/components/shared/TransportTag'
import { Clock, Wallet, ArrowRight } from 'lucide-react'
import { getLocalizedText } from '@/lib/data-loader'
import type { TransportPlaybook } from '@/lib/types'

interface TransportPlaybooksSectionProps {
  playbooks: TransportPlaybook[]
  destinationSlug: string
  locale: string
}

export function TransportPlaybooksSection({
  playbooks,
  destinationSlug,
  locale,
}: TransportPlaybooksSectionProps) {
  const t = useTranslations('destination.transport')

  if (!playbooks || playbooks.length === 0) return null

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('title')}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {playbooks.map((playbook) => {
            const title = getLocalizedText(playbook.title, locale)

            return (
              <div
                key={playbook.id}
                className="p-4 border border-border rounded-lg hover:shadow-sm transition-shadow"
              >
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <h4 className="font-medium text-text-primary mb-1">{title}</h4>
                    <TransportTag type={playbook.type} />
                  </div>
                </div>

                <div className="flex flex-wrap gap-4 text-sm text-text-secondary mb-4">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4 text-accent-green" />
                    {playbook.total_time}
                  </div>
                  <div className="flex items-center gap-1">
                    <Wallet className="w-4 h-4 text-accent-green" />
                    {playbook.total_cost}
                  </div>
                </div>

                <Button variant="outline" size="sm" asChild>
                  <Link href={`/destinations/${destinationSlug}/transport/${playbook.id}`}>
                    {t('view_guide')}
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
