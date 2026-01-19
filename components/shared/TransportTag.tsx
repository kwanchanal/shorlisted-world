import { cn } from '@/lib/utils'
import { Bus, Car, Ship, Plane } from 'lucide-react'

interface TransportTagProps {
  type: 'public' | 'private' | 'ferry' | 'flight' | 'mixed'
  className?: string
}

const transportConfig = {
  public: { icon: Bus, label: 'Public', color: 'text-blue-600', bg: 'bg-blue-100' },
  private: { icon: Car, label: 'Private', color: 'text-purple-600', bg: 'bg-purple-100' },
  ferry: { icon: Ship, label: 'Ferry', color: 'text-cyan-600', bg: 'bg-cyan-100' },
  flight: { icon: Plane, label: 'Flight', color: 'text-indigo-600', bg: 'bg-indigo-100' },
  mixed: { icon: Bus, label: 'Mixed', color: 'text-gray-600', bg: 'bg-gray-100' },
}

export function TransportTag({ type, className }: TransportTagProps) {
  const config = transportConfig[type] || transportConfig.mixed
  const Icon = config.icon

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium',
        config.bg,
        config.color,
        className
      )}
    >
      <Icon className="w-3 h-3" />
      {config.label}
    </span>
  )
}
