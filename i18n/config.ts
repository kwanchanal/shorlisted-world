export const locales = ['th', 'en', 'zh', 'fr', 'ru'] as const
export type Locale = (typeof locales)[number]

export const defaultLocale: Locale = 'th'

export const localeNames: Record<Locale, string> = {
  en: 'English',
  th: 'ไทย',
  zh: '中文',
  fr: 'Français',
  ru: 'Русский',
}

export const localeFlags: Record<Locale, string> = {
  en: '🇬🇧',
  th: '🇹🇭',
  zh: '🇨🇳',
  fr: '🇫🇷',
  ru: '🇷🇺',
}
