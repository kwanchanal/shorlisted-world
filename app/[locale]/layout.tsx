import type { Metadata } from 'next'
import { Inter, Noto_Sans_Thai } from 'next/font/google'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages, setRequestLocale } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { routing } from '@/i18n/routing'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import '@/styles/globals.css'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

const notoSansThai = Noto_Sans_Thai({
  subsets: ['thai'],
  display: 'swap',
  variable: '--font-noto-thai',
})

export const metadata: Metadata = {
  title: {
    default: 'ShortListed.World - Local Travel Knowledge',
    template: '%s | ShortListed.World',
  },
  description:
    'Local knowledge, honest logistics, and real price anchors for Thailand\'s hidden gems. Travel like a local friend is guiding you.',
  keywords: [
    'Thailand travel',
    'local travel guides',
    'authentic travel',
    'hidden gems Thailand',
    'travel planning',
    'local recommendations',
  ],
  authors: [{ name: 'ShortListed.World' }],
  openGraph: {
    title: 'ShortListed.World - Local Travel Knowledge',
    description:
      'Local knowledge, honest logistics, and real price anchors for Thailand\'s hidden gems.',
    url: 'https://shortlisted.world',
    siteName: 'ShortListed.World',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ShortListed.World - Local Travel Knowledge',
    description:
      'Local knowledge, honest logistics, and real price anchors for Thailand\'s hidden gems.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params

  if (!routing.locales.includes(locale as typeof routing.locales[number])) {
    notFound()
  }

  setRequestLocale(locale)

  const messages = await getMessages()

  return (
    <html lang={locale} className={`${inter.variable} ${notoSansThai.variable}`}>
      <body className="min-h-screen flex flex-col font-sans">
        <NextIntlClientProvider messages={messages}>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
