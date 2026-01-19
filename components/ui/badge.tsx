import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center rounded-full px-3 py-1 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-accent-green focus:ring-offset-2',
  {
    variants: {
      variant: {
        default: 'bg-gray-100 text-text-secondary',
        active: 'bg-accent-green-light text-accent-green',
        outline: 'border border-gray-300 text-text-secondary',
        hobby: 'bg-blue-100 text-blue-700',
        vibe: 'bg-purple-100 text-purple-700',
        difficulty: 'bg-orange-100 text-orange-700',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }
