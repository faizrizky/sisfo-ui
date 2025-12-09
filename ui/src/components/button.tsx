import type { VariantProps } from 'class-variance-authority'
import { default as Link } from 'next/link'
import { Slot } from '@radix-ui/react-slot'
import { cva } from 'class-variance-authority'
import { cn } from '~/lib/utils'

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap transition-[color,box-shadow] font-medium rounded-sm disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-5 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:ring-ring/20 focus-visible:border-ring focus-visible:border focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground hover:bg-primary/90 border border-transparent',
        monochome:
          'bg-foreground text-background hover:bg-foreground/80 focus-visible:ring-foreground/20 border border-transparent focus-visible:border-foreground',
        destructive:
          'bg-destructive text-white hover:bg-red-700 focus-visible:border-destructive dark:hover:bg-red-700/50 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60',
        outline:
          'border bg-background hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50',
        'outline-destructive':
          'text-destructive hover:bg-destructive hover:text-white border focus-visible:border-destructive border-destructive dark:hover:bg-red-700/50 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40',
        secondary:
          'bg-secondary text-secondary-foreground hover:bg-secondary/80 border border-transparent',
        ghost: 'hover:bg-accent hover:text-accent-foreground border border-transparent',
        link: 'text-primary underline-offset-4 hover:underline border border-transparent',
      },
      size: {
        default: 'h-10 px-3 py-2 has-[>svg]:px-3',
        sm: 'h-8 gap-1.5 px-3 has-[>svg]:px-2.5',
        lg: 'h-12 rounded-md px-6 has-[>svg]:px-3',
        icon: 'size-10',
      },
    },
    defaultVariants: {
      variant: 'monochome',
      size: 'default',
    },
  }
)

type ButtonProps = React.ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }

function Button({ className, variant, size, asChild = false, ...props }: ButtonProps) {
  const Comp = asChild ? Slot : 'button'

  return (
    <Comp
      data-slot='button'
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

function ButtonLink({
  children,
  href,
  linkProps,
  ...props
}: React.ComponentProps<typeof Button> & {
  href: React.ComponentProps<typeof Link>['href']
  linkProps?: Omit<React.ComponentProps<typeof Link>, 'href'>
}) {
  function handleKeyUp(e: React.KeyboardEvent<HTMLAnchorElement>) {
    if (e.code === 'Space') {
      if (href && !props.disabled) {
        e.preventDefault()
        e.currentTarget.click()
      }
    }
  }
  return (
    <Button {...props} asChild>
      <Link
        href={href}
        {...linkProps}
        role='button'
        tabIndex={props.disabled ? -1 : 0}
        onKeyDown={handleKeyUp}
      >
        {children}
      </Link>
    </Button>
  )
}

export type { ButtonProps }

export { Button, ButtonLink, buttonVariants }
