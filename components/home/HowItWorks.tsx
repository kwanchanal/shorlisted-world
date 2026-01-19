'use client'

import { useTranslations } from 'next-intl'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Users, Map, Zap } from 'lucide-react'

const steps = [
  { icon: Users, key: 'step1' },
  { icon: Map, key: 'step2' },
  { icon: Zap, key: 'step3' },
] as const

export function HowItWorks() {
  const t = useTranslations('home.how_it_works')

  return (
    <section id="how-it-works" className="section-padding bg-surface">
      <div className="container-wide">
        <h2 className="text-center mb-12">{t('title')}</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step) => {
            const Icon = step.icon
            return (
              <Card key={step.key} className="text-center border-none shadow-none bg-transparent">
                <CardHeader>
                  <div className="mx-auto w-16 h-16 rounded-full bg-accent-green-light flex items-center justify-center mb-4">
                    <Icon className="w-8 h-8 text-accent-green" />
                  </div>
                  <CardTitle className="text-xl">
                    {t(`${step.key}_title`)}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-text-secondary">
                    {t(`${step.key}_desc`)}
                  </p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
