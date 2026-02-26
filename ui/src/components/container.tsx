'use client'

import type { BreadcrumbsProps } from '~/compounds/breadcrumb'
import { isValidElement } from 'react'
import { useParams, usePathname, useRouter } from 'next/navigation'
import { Slot } from '@radix-ui/react-slot'
import { cn } from '~/lib/utils'
import { Breadcrumbs, BreadcrumbsLinked } from '~/compounds/breadcrumb'
import { Icon } from '~/components/icon'
import { Button } from '~/components/button'

interface ContainerProps {
  headline?: React.ReactNode
  afterWrapper?: React.ReactNode
  beforeWrapper?: React.ReactNode
  breadcrumbs?: Partial<BreadcrumbsProps>
  headerProps?: Omit<React.ComponentPropsWithRef<'div'>, 'children'>
  wrapperProps?: Omit<React.ComponentPropsWithRef<'div'>, 'children'>
  contentProps?: Omit<React.ComponentPropsWithRef<'div'>, 'children'>
  backButtonProps?: Omit<React.ComponentPropsWithRef<'button'>, 'children'>
}

function Container({
  breadcrumbs,
  afterWrapper,
  beforeWrapper,
  headline,
  headerProps,
  wrapperProps,
  contentProps,
  backButtonProps,
  ...containerProps
}: ContainerProps & React.ComponentPropsWithRef<'div'>) {
  const pathname = usePathname()
  const router = useRouter()
  const params = useParams()
  const path = pathname.replace(/\/\//g, '/').split('/').filter(Boolean)
  const Headline = isValidElement(headline) ? Slot : 'h2'
  const requiredBackButton = !!Object.keys(params).length

  if (isValidElement(headline) && headline.type !== 'h2') {
    // eslint-disable-next-line @typescript-eslint/restrict-template-expressions
    throw new Error(`Unexpected "${headline.type}" of headline type. Expected: "h2"`)
  }

  return (
    <div
      {...containerProps}
      data-slot='container'
      className={cn('mx-5 my-5 flex flex-col gap-6 md:mx-10 md:my-10', containerProps?.className)}
    >
      <header
        {...headerProps}
        data-slot='container-header'
        className={cn('flex flex-row flex-wrap justify-between gap-3', headerProps?.className)}
      >
        {beforeWrapper}
        <div
          {...wrapperProps}
          data-slot='container-wrapper'
          className={cn('flex max-w-full grow flex-col gap-3', wrapperProps?.className)}
        >
          <Headline
            data-slot='container-headline'
            className='flex flex-row items-center gap-2 text-2xl font-bold uppercase'
          >
            {requiredBackButton && (
              <Button
                size='icon'
                variant='ghost'
                {...backButtonProps}
                className={cn('size-8', backButtonProps?.className)}
                onClick={(e) => {
                  backButtonProps?.onClick?.(e)

                  if (!e.defaultPrevented) {
                    router.back()
                  }
                }}
              >
                <Icon type='Ikon Kembali' size={21} className='size-auto' />
              </Button>
            )}
            {headline ?? (path[path.length - 1]?.split('-').join(' ') || 'Home')}
          </Headline>
          {breadcrumbs?.items ? (
            <Breadcrumbs {...breadcrumbs} items={breadcrumbs.items} />
          ) : (
            <BreadcrumbsLinked {...breadcrumbs} />
          )}
        </div>
        {afterWrapper}
      </header>
      <div
        {...contentProps}
        data-slot='container-content'
        className={cn(
          'bg-background @container/container-content rounded-md p-5 md:p-6',
          contentProps?.className
        )}
      >
        {containerProps?.children}
      </div>
    </div>
  )
}

export type { ContainerProps }

export { Container }
