'use client'

import { useTranslations } from 'next-intl'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { MessageCircle } from 'lucide-react'

export function FriendNoteCard() {
  const t = useTranslations('home.friend_note')

  return (
    <Card className="bg-white border-2 border-accent-green-light relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-accent-green-light/20 rounded-full -translate-y-1/2 translate-x-1/2" />
      <CardHeader className="pb-2">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-accent-green-light flex items-center justify-center">
            <MessageCircle className="w-5 h-5 text-accent-green" />
          </div>
          <h3 className="text-lg font-semibold text-text-primary">
            {t('title')}
          </h3>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-text-secondary italic leading-relaxed">
          {t('content')}
        </p>
      </CardContent>
    </Card>
  )
}
