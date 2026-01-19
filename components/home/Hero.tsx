'use client'

import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/routing'
import { Button } from '@/components/ui/button'
import { ChatInput } from '@/components/ai/ChatInput'
import { QuickActions } from '@/components/ai/QuickActions'
import { Sparkles } from 'lucide-react'

export function Hero() {
  const t = useTranslations('home.hero')
  const tAi = useTranslations('ai')

  const handleChatSubmit = (message: string) => {
    // TODO: Implement AI search
    console.log('Search:', message)
  }

  const handleQuickAction = (action: string) => {
    // TODO: Implement quick action
    console.log('Quick action:', action)
  }

  return (
    <section className="relative min-h-[70vh] flex items-center justify-center bg-gradient-to-b from-accent-green-light/30 via-white to-white">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-accent-green/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent-green/5 rounded-full blur-3xl" />
      </div>

      <div className="relative container-wide py-16 md:py-24">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          {/* AI Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm border border-accent-green/20 rounded-full text-sm font-medium text-accent-green shadow-sm">
            <Sparkles className="w-4 h-4" />
            <span>{t('tagline')}</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-text-primary">
            {tAi('greeting')}
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-text-secondary max-w-xl mx-auto">
            {t('subheadline')}
          </p>

          {/* AI Chat Input */}
          <div className="pt-4">
            <ChatInput onSubmit={handleChatSubmit} />
          </div>

          {/* Quick Actions */}
          <QuickActions onSelect={handleQuickAction} />

          {/* Alternative CTA */}
          <div className="pt-4">
            <p className="text-sm text-text-tertiary mb-3">หรือเลือกดูจุดหมายปลายทางทั้งหมด</p>
            <Button variant="outline" asChild>
              <Link href="/destinations">
                {t('cta_primary')}
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
