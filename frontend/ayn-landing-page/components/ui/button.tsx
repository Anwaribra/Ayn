/* eslint-disable react-refresh/only-export-components */
import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { Loader2 } from 'lucide-react'

import { cn } from '@/lib/utils'

const buttonVariants = cva(
  "ui-motion ui-focusable inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        default:
          'sheen-blue-soft text-primary-foreground shadow-[0_1px_2px_rgb(15_23_42_/_0.14)] hover:-translate-y-px hover:shadow-[0_10px_24px_-14px_color-mix(in_srgb,var(--primary)_75%,transparent)] active:translate-y-0',
        destructive:
          'bg-destructive text-destructive-foreground hover:bg-destructive/90 focus-visible:ring-destructive/20 font-medium',
        outline:
          'border border-border bg-background shadow-xs hover:border-primary/35 hover:bg-primary/[0.06] hover:text-foreground dark:bg-input/30 dark:border-input dark:hover:bg-primary/10',
        secondary:
          'bg-secondary text-secondary-foreground hover:bg-secondary/80',
        ghost:
          'hover:bg-primary/[0.07] hover:text-foreground dark:hover:bg-primary/12',
        link: 'text-primary underline-offset-4 hover:underline',
      },
      size: {
        default: 'h-9 px-4 py-2 has-[>svg]:px-3',
        sm: 'h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5',
        lg: 'h-10 rounded-md px-6 has-[>svg]:px-4',
        icon: 'size-9',
        'icon-sm': 'size-8',
        'icon-lg': 'size-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

function Button({
  className,
  variant,
  size,
  asChild = false,
  isLoading = false,
  ...props
}: React.ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
    isLoading?: boolean
  }) {
  const Comp = asChild ? Slot : 'button'
  const defaultType = asChild ? undefined : (props.type || 'button')

  if (asChild) {
    return (
      <Comp
        data-slot="button"
        type={defaultType}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    )
  }

  return (
    <button
      data-slot="button"
      type={defaultType}
      disabled={isLoading || props.disabled}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    >
      {isLoading && <Loader2 className="animate-spin mr-2" />}
      {props.children}
    </button>
  )
}

export { Button, buttonVariants }
