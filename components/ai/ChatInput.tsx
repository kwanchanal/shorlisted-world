'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { Mic, Sparkles, Send } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface ChatInputProps {
  onSubmit?: (message: string) => void
  placeholder?: string
}

export function ChatInput({ onSubmit, placeholder }: ChatInputProps) {
  const t = useTranslations('ai')
  const [message, setMessage] = useState('')
  const [isFocused, setIsFocused] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (message.trim() && onSubmit) {
      onSubmit(message)
      setMessage('')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto">
      <div
        className={`
          relative flex items-center bg-white rounded-2xl border-2
          transition-all duration-300 shadow-lg
          ${isFocused ? 'border-accent-green shadow-xl' : 'border-gray-200 hover:border-gray-300'}
        `}
      >
        {/* AI Icon */}
        <div className="pl-4">
          <Sparkles className="w-5 h-5 text-accent-green" />
        </div>

        {/* Input */}
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={placeholder || t('placeholder')}
          className="flex-1 px-4 py-4 text-lg bg-transparent outline-none placeholder:text-gray-400"
        />

        {/* Voice Input Button */}
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="mr-1 text-gray-400 hover:text-accent-green hover:bg-accent-green-light"
          aria-label={t('voice_input')}
        >
          <Mic className="w-5 h-5" />
        </Button>

        {/* Submit Button */}
        <Button
          type="submit"
          size="icon"
          className="mr-2 bg-accent-green hover:bg-accent-green-hover rounded-xl"
          disabled={!message.trim()}
        >
          <Send className="w-4 h-4" />
        </Button>
      </div>
    </form>
  )
}
