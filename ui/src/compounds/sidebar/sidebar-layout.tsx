'use client'

import { Fragment } from 'react'
import { cn } from '~/lib/utils'
import { SidebarList } from '~/compounds/sidebar/sidebar-list'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarProvider,
  SidebarSeparator,
  SidebarTrigger,
} from '~/components/sidebar'

interface SidebarLayoutOption {
  path: string
  aliases: string
  hide?: boolean
  priority?: number
  icon?: React.ReactNode
  newTab?: boolean
  exact?: boolean
  child?: (Omit<SidebarLayoutOption, 'icon' | 'child' | 'path'> &
    Partial<Pick<SidebarLayoutOption, 'child'>> &
    Required<Pick<SidebarLayoutOption, 'path'>>)[]
}

interface SidebarLayoutProps {
  items: { title?: React.ReactNode; menus: SidebarLayoutOption[] }[]
  logo?: React.ReactNode
  props?: {
    sidebar?: React.ComponentProps<typeof Sidebar>
    sidebarProvider?: Omit<React.ComponentProps<typeof SidebarProvider>, 'menus'>
    sidebarInset?: React.ComponentProps<typeof SidebarInset>
    sidebarHeader?: React.ComponentProps<typeof SidebarHeader>
    sidebarHeaderGroup?: React.ComponentProps<typeof SidebarGroup>
    sidebarContent?: React.ComponentProps<typeof SidebarContent>
    sidebarContentGroup?: React.ComponentProps<typeof SidebarGroup>
    sidebarContentMenu?: React.ComponentProps<typeof SidebarMenu>
    sidebarList?: Omit<React.ComponentProps<typeof SidebarList>, 'items'>
    sidebarFooter?: React.ComponentProps<typeof SidebarFooter>
    sidebarSeparator?: React.ComponentProps<typeof SidebarSeparator>
    trigger?: React.ComponentProps<typeof SidebarTrigger>
    triggerMobile?: React.ComponentProps<typeof SidebarTrigger>
    triggerMobileContainer?: React.ComponentProps<'div'>
    triggerMobileWrapper?: React.ComponentProps<'div'>
    mainWrapper?: React.ComponentProps<'div'>
  }
}

function SidebarLayout({
  items,
  logo,
  props,
  children,
}: React.PropsWithChildren<SidebarLayoutProps>) {
  return (
    <SidebarProvider {...{ ...props?.sidebarProvider }}>
      <Sidebar collapsible='icon' {...props?.sidebar}>
        <SidebarHeader {...props?.sidebarHeader}>
          <SidebarGroup {...props?.sidebarHeaderGroup}>
            {logo}
            <SidebarTrigger {...props?.trigger} />
          </SidebarGroup>
        </SidebarHeader>
        <SidebarSeparator {...props?.sidebarSeparator} />
        <SidebarContent {...props?.sidebarContent}>
          {items.map((item, i) => (
            <Fragment key={i}>
              {i > 0 && <SidebarSeparator {...props?.sidebarSeparator} />}
              <SidebarGroup {...props?.sidebarContentGroup}>
                <SidebarMenu {...props?.sidebarContentMenu}>
                  {item.title}
                  <SidebarList {...props?.sidebarList} items={item.menus} />
                </SidebarMenu>
              </SidebarGroup>
            </Fragment>
          ))}
        </SidebarContent>
        <SidebarFooter {...props?.sidebarFooter} />
      </Sidebar>
      <SidebarInset {...props?.sidebarInset}>
        <div
          {...props?.triggerMobileContainer}
          className={cn(
            'flex shrink-0 items-center gap-2 border-b p-2 md:hidden',
            props?.triggerMobileContainer?.className
          )}
        >
          <div
            {...props?.triggerMobileWrapper}
            className={cn('flex items-center gap-2', props?.triggerMobileWrapper?.className)}
          >
            <SidebarTrigger {...props?.triggerMobile} />
          </div>
        </div>
        <div {...props?.mainWrapper} className={cn('h-full w-full', props?.mainWrapper)}>
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}

export type { SidebarLayoutProps, SidebarLayoutOption }

export { SidebarLayout }
