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
    sidebar?: Omit<React.ComponentProps<typeof Sidebar>, 'children'>
    sidebarProvider?: Omit<React.ComponentProps<typeof SidebarProvider>, 'menus'>
    sidebarInset?: Omit<React.ComponentProps<typeof SidebarInset>, 'children'>
    sidebarHeader?: Omit<React.ComponentProps<typeof SidebarHeader>, 'children'>
    sidebarHeaderGroup?: Omit<React.ComponentProps<typeof SidebarGroup>, 'children'>
    sidebarContent?: Omit<React.ComponentProps<typeof SidebarContent>, 'children'>
    sidebarContentGroup?: Omit<React.ComponentProps<typeof SidebarGroup>, 'children'>
    sidebarContentMenu?: Omit<React.ComponentProps<typeof SidebarMenu>, 'children'>
    sidebarList?: Omit<React.ComponentProps<typeof SidebarList>, 'items'>
    sidebarFooter?: Omit<React.ComponentProps<typeof SidebarFooter>, 'children'>
    sidebarSeparator?: React.ComponentProps<typeof SidebarSeparator>
    trigger?: Omit<React.ComponentProps<typeof SidebarTrigger>, 'children'>
    triggerMobile?: Omit<React.ComponentProps<typeof SidebarTrigger>, 'children'>
    triggerMobileContainer?: Omit<React.ComponentProps<'div'>, 'children'>
    triggerMobileWrapper?: Omit<React.ComponentProps<'div'>, 'children'>
    mainWrapper?: Omit<React.ComponentProps<'div'>, 'children'>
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
