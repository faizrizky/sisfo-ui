'use client'

import type { BreadcrumbsProps } from '$/components/breadcrumbs'
import { isValidElement } from 'react'
import { usePathname } from 'next/navigation'
import { Slot } from '@radix-ui/react-slot'
import { cn } from '$/lib/utils'
import { Breadcrumbs, BreadcrumbsLinked } from '$/components/breadcrumbs'

interface ContainerProps {
  headline?: React.ReactNode
  afterWrapper?: React.ReactNode
  beforeWrapper?: React.ReactNode
  breadcrumbs?: Partial<BreadcrumbsProps>
  headerProps?: Omit<React.ComponentPropsWithRef<'div'>, 'children'>
  wrapperProps?: Omit<React.ComponentPropsWithRef<'div'>, 'children'>
}

function Container({
  breadcrumbs,
  afterWrapper,
  beforeWrapper,
  headline,
  headerProps,
  wrapperProps,
  ...containerProps
}: ContainerProps & React.ComponentPropsWithRef<'div'>) {
  const pathname = usePathname()
  const path = pathname.replace(/\/\//g, '/').split('/').filter(Boolean)
  const Headline = isValidElement(headline) ? Slot : 'h2'

  if (isValidElement(headline) && headline.type !== 'h2') {
    // eslint-disable-next-line @typescript-eslint/restrict-template-expressions
    throw new Error(`Unexpected "${headline.type}" of headline type. Expected: "h2"`)
  }

  return (
    <div
      {...containerProps}
      data-slot='container'
      className={cn('mx-7 my-7 flex flex-col gap-6 md:mx-10 md:mt-10', containerProps?.className)}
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
            className='flex flex-row items-center gap-2 text-3xl font-bold capitalize'
          >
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
      {containerProps?.children}
    </div>
  )
}

export type { ContainerProps }

export { Container }
