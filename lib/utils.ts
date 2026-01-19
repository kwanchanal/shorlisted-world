import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatPrice(price: number | string, currency = 'THB'): string {
  if (typeof price === 'string') return price
  return new Intl.NumberFormat('en-US', {
    style: 'decimal',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price) + ' ' + currency
}

export function getPriceRangeIndicator(range: string): string {
  switch (range.toLowerCase()) {
    case 'budget':
      return '$'
    case 'mid':
    case 'mid-range':
      return '$$'
    case 'high':
    case 'high-end':
      return '$$$'
    default:
      return '$$'
  }
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/--+/g, '-')
    .trim()
}
