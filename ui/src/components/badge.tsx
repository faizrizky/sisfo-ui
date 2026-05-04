import type { VariantProps } from 'class-variance-authority'
import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva } from 'class-variance-authority'
import { cn } from '~/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center justify-center rounded-[5px] border px-2.5 py-1.25 text-sm font-medium w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1 [&>svg]:pointer-events-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive transition-[color,box-shadow] overflow-hidden',
  {
    variants: {
      variant: {
        default: 'border-transparent bg-primary text-primary-foreground [a&]:hover:bg-primary/90',
        secondary:
          'border-transparent bg-secondary text-secondary-foreground [a&]:hover:bg-secondary/90',
        outline: 'text-foreground [a&]:hover:bg-accent [a&]:hover:text-accent-foreground',
        // custom variant
        // -- success --
        'success-ghost': 'text-emerald-500 border-none bg-transparent rounded-none px-0',
        'success-outline': 'text-emerald-500 border-emerald-500 bg-emerald-50',
        'success-light': 'bg-lime-500 border-lime-600 text-white',
        success: 'bg-emerald-500 border-emerald-500 text-white text-shadow-xs',
        // -- info --
        'info-ghost': 'text-blue-500 border-none bg-transparent rounded-none px-0',
        'info-outline': 'text-blue-500 border-blue-500 bg-cyan-50',
        // -- warning --
        'warning-ghost': 'text-yellow-400 border-none bg-transparent rounded-none px-0',
        'warning-outline': 'text-yellow-400 border-yellow-400 bg-yellow-50',
        'warning-light': 'bg-amber-300/90 border-yellow-500 text-white',
        warning: 'bg-yellow-400 border-yellow-400 text-white text-shadow-xs',
        // -- destructive --
        'destructive-outline': 'text-red-500 border-red-500 bg-red-50',
        'destructive-light': 'bg-red-500 border-red-500 text-white text-shadow-xs',
        destructive: 'bg-rose-700 border-rose-800 text-white',
        // -- attention --
        'attention-light': 'bg-amber-500 border-amber-600 text-white',
        'attention-outline': 'text-orange-500 border-orange-500 bg-orange-50',
        attention: 'bg-orange-500 border-orange-600 text-white',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
)

function Badge({
  className,
  variant,
  asChild = false,
  ...props
}: React.ComponentProps<'span'> & VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : 'span'

  return <Comp data-slot='badge' className={cn(badgeVariants({ variant }), className)} {...props} />
}

export { Badge, badgeVariants }
