import { setRequestLocale, getTranslations } from 'next-intl/server'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import {
  getDestinationBySlug,
  getTransportPlaybookById,
  getLocalizedText,
  getAllTransportParams,
} from '@/lib/data-loader'
import { TransportTag } from '@/components/shared/TransportTag'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowLeft, Clock, Wallet, AlertCircle, Lightbulb, ChevronRight } from 'lucide-react'
import type { Metadata } from 'next'

export function generateStaticParams() {
  return getAllTransportParams()
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string; id: string }>
}): Promise<Metadata> {
  const { locale, slug, id } = await params
  const playbook = getTransportPlaybookById(slug, id)

  if (!playbook) {
    return { title: 'Transport Guide Not Found' }
  }

  const title = getLocalizedText(playbook.title, locale)

  return {
    title: `Transport: ${title}`,
    description: `Complete transport guide: ${title}`,
  }
}

export default async function TransportDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string; id: string }>
}) {
  const { locale, slug, id } = await params
  setRequestLocale(locale)

  const destination = getDestinationBySlug(slug)
  const playbook = getTransportPlaybookById(slug, id)

  if (!destination || !playbook) {
    notFound()
  }

  const t = await getTranslations('transport')

  const title = getLocalizedText(playbook.title, locale)
  const destinationName = getLocalizedText(destination.name, locale)
  const lastMile = playbook.last_mile ? getLocalizedText(playbook.last_mile, locale) : null

  return (
    <article className="section-padding">
      <div className="container-wide">
        {/* Back Link */}
        <Link
          href={`/destinations/${slug}`}
          className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-accent-green mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to {destinationName}
        </Link>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Header */}
            <header>
              <div className="flex items-center gap-3 mb-4">
                <TransportTag type={playbook.type} />
              </div>
              <h1 className="mb-4">{title}</h1>

              <div className="flex flex-wrap gap-6 text-text-secondary">
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-accent-green" />
                  <span>Total: {playbook.total_time}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Wallet className="w-5 h-5 text-accent-green" />
                  <span>Cost: {playbook.total_cost}</span>
                </div>
              </div>
            </header>

            {/* Step-by-Step Guide */}
            <Card>
              <CardHeader>
                <CardTitle>{t('step_by_step')}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="relative">
                  {/* Timeline line */}
                  <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-border" />

                  <div className="space-y-6">
                    {playbook.steps.map((step, index) => {
                      const stepTitle = getLocalizedText(step.title, locale)
                      const stepDescription = getLocalizedText(step.description, locale)
                      const stepTips = step.tips ? getLocalizedText(step.tips, locale) : null

                      return (
                        <div key={step.order} className="relative pl-10">
                          {/* Step number */}
                          <div className="absolute left-0 w-8 h-8 bg-accent-green text-white rounded-full flex items-center justify-center text-sm font-bold">
                            {step.order}
                          </div>

                          <div className="p-4 bg-surface rounded-lg">
                            <div className="flex items-start justify-between gap-2 mb-2">
                              <h4 className="font-medium text-text-primary">{stepTitle}</h4>
                              <div className="flex items-center gap-3 text-sm text-text-secondary">
                                <span className="flex items-center gap-1">
                                  <Clock className="w-3 h-3" />
                                  {step.duration}
                                </span>
                                {step.cost && (
                                  <span className="flex items-center gap-1">
                                    <Wallet className="w-3 h-3" />
                                    {step.cost}
                                  </span>
                                )}
                              </div>
                            </div>

                            <p className="text-sm text-text-secondary mb-3">{stepDescription}</p>

                            {stepTips && (
                              <div className="flex items-start gap-2 p-2 bg-accent-green-light/50 rounded text-sm">
                                <Lightbulb className="w-4 h-4 text-accent-green flex-shrink-0 mt-0.5" />
                                <span className="text-text-secondary">{stepTips}</span>
                              </div>
                            )}
                          </div>

                          {/* Connector arrow */}
                          {index < playbook.steps.length - 1 && (
                            <div className="absolute left-3.5 -bottom-3 text-border">
                              <ChevronRight className="w-4 h-4 rotate-90" />
                            </div>
                          )}
                        </div>
                      )
                    })}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Last Mile Tips */}
            {lastMile && (
              <Card>
                <CardHeader>
                  <CardTitle>{t('last_mile')}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-text-secondary">{lastMile}</p>
                </CardContent>
              </Card>
            )}

            {/* Pro Tips */}
            {playbook.pro_tips && playbook.pro_tips.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>{t('pro_tips')}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {playbook.pro_tips.map((tip, index) => {
                      const tipText = getLocalizedText(tip, locale)
                      return (
                        <li key={index} className="flex items-start gap-3">
                          <div className="w-6 h-6 rounded-full bg-accent-green-light flex items-center justify-center flex-shrink-0">
                            <Lightbulb className="w-3 h-3 text-accent-green" />
                          </div>
                          <span className="text-text-secondary">{tipText}</span>
                        </li>
                      )
                    })}
                  </ul>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            {/* Quick Summary */}
            <Card>
              <CardHeader>
                <CardTitle>{t('overview')}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm text-text-secondary">Transport Type</p>
                  <TransportTag type={playbook.type} />
                </div>
                <div>
                  <p className="text-sm text-text-secondary">Total Time</p>
                  <p className="font-medium">{playbook.total_time}</p>
                </div>
                <div>
                  <p className="text-sm text-text-secondary">Total Cost</p>
                  <p className="font-medium">{playbook.total_cost}</p>
                </div>
                {playbook.buffer_recommendation && (
                  <div>
                    <p className="text-sm text-text-secondary">Buffer Recommendation</p>
                    <p className="font-medium">{playbook.buffer_recommendation}</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Warning Card */}
            <Card className="border-warning/50 bg-warning/5">
              <CardContent className="pt-6">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-warning flex-shrink-0" />
                  <div>
                    <h4 className="font-medium text-text-primary mb-1">Important</h4>
                    <p className="text-sm text-text-secondary">
                      Times and prices are typical ranges based on local knowledge. Always verify current schedules and fares before travel.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </aside>
        </div>
      </div>
    </article>
  )
}
