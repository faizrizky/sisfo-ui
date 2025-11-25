'use client'

import { Fragment } from 'react'
import { usePathname } from 'next/navigation'
import { default as Link } from 'next/link'
import { cn } from '~/lib/utils'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '~/components/breadcrumb'

interface BreadcrumbsForwardedProps {
  breadcrumb?: Omit<React.ComponentProps<typeof Breadcrumb>, 'children'>
  breadcrumbList?: Omit<React.ComponentProps<typeof BreadcrumbList>, 'children'>
  breadcrumbSeparator?: React.ComponentProps<typeof BreadcrumbSeparator>
  breadcrumbItem?: Omit<React.ComponentProps<typeof BreadcrumbItem>, 'children'>
  breadcrumbPage?: Omit<React.ComponentProps<typeof BreadcrumbPage>, 'children'>
  breadcrumbLink?: Omit<React.ComponentProps<typeof Link>, 'href' | 'children'>
}

interface BreadcrumbsProps extends BreadcrumbsForwardedProps {
  items: {
    path?: string | null
    aliases: string
  }[]
}

function Breadcrumbs({ items, ...props }: BreadcrumbsProps) {
  return (
    <Breadcrumb
      {...props?.breadcrumb}
      className={cn('max-w-full overflow-x-auto', props?.breadcrumb?.className)}
    >
      <BreadcrumbList
        {...props?.breadcrumbList}
        className={cn(
          'bg-background w-fit flex-nowrap rounded px-2 py-1 text-sm tracking-normal whitespace-nowrap',
          props?.breadcrumbList?.className
        )}
      >
        {items.map(({ path, aliases }, index) => (
          <Fragment key={index}>
            {!!index && (
              <BreadcrumbSeparator
                {...props?.breadcrumbSeparator}
                className={cn('z-0 mx-2', props?.breadcrumbSeparator?.className)}
              />
            )}
            {path ? (
              <BreadcrumbItem {...props?.breadcrumbItem}>
                <BreadcrumbLink asChild>
                  <Link {...props?.breadcrumbLink} href={`/${path}`.replace(/\/\//g, '/')}>
                    {aliases}
                  </Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
            ) : (
              <BreadcrumbItem {...props?.breadcrumbItem}>
                <BreadcrumbPage {...props?.breadcrumbPage}>{aliases}</BreadcrumbPage>
              </BreadcrumbItem>
            )}
          </Fragment>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  )
}

function BreadcrumbsLinked(props?: Omit<BreadcrumbsProps, 'items'>) {
  const pathname = usePathname()
  const src = pathname
    .replace(/\/\//g, '/')
    .split('/')
    .filter(Boolean)
    .map((item) => ({ path: item, alias: item.replace(/-/g, ' ') }))

  return (
    <Breadcrumb
      {...props?.breadcrumb}
      className={cn('max-w-full overflow-x-auto', props?.breadcrumb?.className)}
    >
      <BreadcrumbList
        {...props?.breadcrumbList}
        className={cn(
          'bg-background w-fit flex-nowrap rounded px-2 py-1 text-sm tracking-normal whitespace-nowrap capitalize',
          props?.breadcrumbList?.className
        )}
      >
        {(!src.length ? [{ path: '/', alias: 'Home' }] : src).map(({ path, alias }, index) => (
          <Fragment key={index}>
            {!!index && (
              <BreadcrumbSeparator
                {...props?.breadcrumbSeparator}
                className={cn('z-0 mx-2', props?.breadcrumbSeparator?.className)}
              />
            )}
            {(!src.length ? true : index === src.length - 1) ? (
              <BreadcrumbItem {...props?.breadcrumbItem}>
                <BreadcrumbPage {...props?.breadcrumbPage}>{alias}</BreadcrumbPage>
              </BreadcrumbItem>
            ) : (
              <BreadcrumbItem {...props?.breadcrumbItem}>
                <BreadcrumbLink asChild>
                  <Link {...props?.breadcrumbLink} href={`/${path}`.replace(/\/\//g, '/')}>
                    {alias}
                  </Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
            )}
          </Fragment>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  )
}

export type { BreadcrumbsProps, BreadcrumbsForwardedProps }

export { Breadcrumbs, BreadcrumbsLinked }
