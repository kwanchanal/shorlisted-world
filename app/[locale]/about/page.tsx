import { setRequestLocale } from 'next-intl/server'
import { Card, CardContent } from '@/components/ui/card'
import { Users, Map, Zap, Heart } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About',
  description: 'Learn about ShortListed.World - local knowledge for authentic travel experiences in Thailand.',
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)

  return (
    <article className="section-padding">
      <div className="container-wide max-w-4xl">
        <h1 className="text-center mb-8">About ShortListed.World</h1>

        {/* Intro */}
        <section className="mb-12">
          <p className="text-lg text-text-secondary text-center max-w-2xl mx-auto">
            We believe the best travel advice comes from friends who actually know the place.
            ShortListed transforms local knowledge into actionable travel guides—no fluff,
            just practical information you can trust.
          </p>
        </section>

        {/* What We Are / What We're Not */}
        <section className="mb-12 grid md:grid-cols-2 gap-8">
          <Card className="border-accent-green">
            <CardContent className="pt-6">
              <h3 className="text-accent-green mb-4">What We Are</h3>
              <ul className="space-y-3 text-text-secondary">
                <li className="flex items-start gap-2">
                  <span className="text-accent-green">✓</span>
                  Curated local knowledge from people who live there
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent-green">✓</span>
                  Practical logistics layer with real door-to-door times
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent-green">✓</span>
                  Honest price anchors so you know what to expect
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent-green">✓</span>
                  Focused on non-obvious destinations worth discovering
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-error">
            <CardContent className="pt-6">
              <h3 className="text-error mb-4">What We&apos;re Not</h3>
              <ul className="space-y-3 text-text-secondary">
                <li className="flex items-start gap-2">
                  <span className="text-error">✗</span>
                  A booking platform or affiliate link farm
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-error">✗</span>
                  A review aggregator with anonymous ratings
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-error">✗</span>
                  A comprehensive database of everything
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-error">✗</span>
                  Marketing copy disguised as travel advice
                </li>
              </ul>
            </CardContent>
          </Card>
        </section>

        {/* Our Approach */}
        <section className="mb-12">
          <h2 className="text-center mb-8">Our Approach</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-accent-green-light flex items-center justify-center flex-shrink-0">
                <Users className="w-6 h-6 text-accent-green" />
              </div>
              <div>
                <h4 className="font-semibold mb-2">Local Contributors</h4>
                <p className="text-text-secondary text-sm">
                  Every destination guide is written by someone who lives there or visits
                  regularly. No generic travel writer content.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-accent-green-light flex items-center justify-center flex-shrink-0">
                <Map className="w-6 h-6 text-accent-green" />
              </div>
              <div>
                <h4 className="font-semibold mb-2">Real Logistics</h4>
                <p className="text-text-secondary text-sm">
                  Door-to-door times that include realistic buffers. Transport playbooks
                  that account for missed connections and last-mile challenges.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-accent-green-light flex items-center justify-center flex-shrink-0">
                <Zap className="w-6 h-6 text-accent-green" />
              </div>
              <div>
                <h4 className="font-semibold mb-2">No Fluff</h4>
                <p className="text-text-secondary text-sm">
                  Short sentences. Practical information. What to do and—just as
                  importantly—what to avoid.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-accent-green-light flex items-center justify-center flex-shrink-0">
                <Heart className="w-6 h-6 text-accent-green" />
              </div>
              <div>
                <h4 className="font-semibold mb-2">Friend-Like Tone</h4>
                <p className="text-text-secondary text-sm">
                  Imagine your well-traveled friend texting you recommendations.
                  That&apos;s the voice we aim for—helpful, honest, and direct.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Price Disclaimer */}
        <section className="bg-surface rounded-lg p-6 md:p-8">
          <h3 className="mb-4">A Note About Prices & Times</h3>
          <p className="text-text-secondary mb-4">
            All prices and times on ShortListed.World are <strong>typical ranges</strong> based
            on local knowledge—not guarantees. Think of them as fair anchors to help you
            avoid getting ripped off, not exact quotes.
          </p>
          <p className="text-text-secondary">
            Conditions change. Seasons affect availability. Always verify current information
            before making decisions. Our goal is to give you realistic expectations, not
            false precision.
          </p>
        </section>
      </div>
    </article>
  )
}
