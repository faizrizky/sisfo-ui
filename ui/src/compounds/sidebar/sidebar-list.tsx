'use client'

import type { SidebarLayoutOption } from '~/compounds/sidebar/sidebar-layout'
import { useEffect, useRef, useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { ChevronDownIcon } from 'lucide-react'
import { cn, joinPaths } from '~/lib/utils'
import { collectOpenAccordions } from '~/lib/helpers'
import { SidebarMenuButton, SidebarMenuItem, useSidebar } from '~/components/sidebar'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '~/components/accordion'

interface SidebarListProps {
  items: SidebarLayoutOption[]
  buttonClasses?: string
}

interface SidebarListRenderProps {
  item: SidebarLayoutOption
  sidebarAccordionRef: React.RefObject<string[]>
  rootPath?: string
}

function SidebarList({ items, buttonClasses }: SidebarListProps) {
  const path = usePathname()
  const router = useRouter()
  const sidebarAccordionRef = useRef<string[]>([])
  const { open, isMobile, setOpen, setOpenMobile } = useSidebar()
  const [accordionState, setAccordionState] = useState(collectOpenAccordions(items, path))

  // Sync state with path changes (handles browser back/forward navigation)
  useEffect(() => {
    const openAccordions = collectOpenAccordions(items, path)
    setAccordionState(openAccordions)
    sidebarAccordionRef.current = openAccordions // Keep ref in sync
  }, [path, items])

  function onClickHandler(pathname: string, shouldNewTab = false) {
    if (path === pathname) return

    if (shouldNewTab) {
      return window.open(pathname)
    }

    // Push to the selected path
    router.push(pathname)

    // Update both state AND ref
    const openAccordions = collectOpenAccordions(items, pathname)

    setAccordionState(openAccordions)
    sidebarAccordionRef.current = openAccordions // Keep ref in sync

    if (isMobile && path) setOpenMobile(false)
  }

  function RenderItem({ item, rootPath = '' }: SidebarListRenderProps) {
    const { aliases, icon, child, path: itemPath, newTab = false, exact = false } = item
    const fullPath = (exact ? itemPath : joinPaths(rootPath, itemPath)) || '/'
    const hasChild = child && child.length > 0
    const openAccordions = collectOpenAccordions(items, path)
    const activePathWhenCollapsed = !open && openAccordions.length > 0 ? openAccordions[0] : null
    const isActive = !open && activePathWhenCollapsed === itemPath
    const buttonRef = useRef<HTMLButtonElement | null>(null)

    useEffect(() => {
      const activeElement = buttonRef.current

      if (!activeElement || !JSON.parse(activeElement.dataset.active ?? 'false')) {
        return
      }

      buttonRef.current?.scrollIntoView({ block: 'nearest' })
    }, [])

    if (hasChild) {
      return (
        <Accordion key={itemPath} type='multiple' defaultValue={accordionState}>
          <AccordionItem value={itemPath}>
            <AccordionTrigger asChild>
              <SidebarMenuButton
                ref={buttonRef}
                tooltip={aliases}
                isActive={isActive || path === itemPath}
                tabIndex={isActive || path === itemPath ? -1 : void 0}
                className={cn(buttonClasses)}
                onClick={(e) => {
                  if (!open) {
                    // If sidebar is closed, open it
                    setOpen(true)
                    // Let the click event continue to AccordionTrigger,
                    // which will call `onValueChange` and open this item
                  }

                  // Handle case where item looks like accordion but is actually a link
                  if (!hasChild) {
                    e.preventDefault() // Stop accordion from toggling
                    e.stopPropagation()
                    onClickHandler(fullPath, newTab)
                  }

                  // If `hasChild` is true, do nothing here
                  // Let AccordionTrigger handle the click and call `onValueChange`
                }}
              >
                {icon}
                <span className='[[data-collapsible][data-state=collapsed]_&]:opacity-0'>
                  {aliases}
                </span>
                <ChevronDownIcon
                  data-disable-chevron={!hasChild}
                  className='text-sidebar-accent-foreground/40 group-data-[active=true]:text-primary-foreground pointer-events-none relative ml-auto size-4 shrink-0 transition-transform duration-200 group-data-[state=open]:rotate-180 data-[disabled-chevron=true]:hidden'
                />
              </SidebarMenuButton>
            </AccordionTrigger>
            <AccordionContent
              className='pl-8 *:mt-1 group-data-[state=collapsed]:hidden in-data-[has-valid-root-path="true"]:hidden'
              data-has-valid-root-path={!hasChild && !!itemPath}
            >
              {child
                ?.filter((item) => !item.hide)
                ?.sort((a, b) => (a.priority ?? 10) - (b.priority ?? 10))
                .map((c) => (
                  <RenderItem
                    key={c.path}
                    {...{ item: c, sidebarAccordionRef }}
                    rootPath={fullPath}
                  />
                ))}
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      )
    }

    return (
      <SidebarMenuButton
        ref={buttonRef}
        key={itemPath}
        isActive={fullPath === path || path.startsWith(fullPath)}
        tabIndex={fullPath === path ? -1 : void 0}
        tooltip={aliases}
        onClick={() => onClickHandler(fullPath, newTab)}
        className={cn(buttonClasses)}
      >
        {icon}
        <span>{aliases}</span>
      </SidebarMenuButton>
    )
  }

  return [...items]
    .filter((item) => !item.hide)
    .sort((a, b) => (a.priority ?? 10) - (b.priority ?? 10))
    .map((item) => (
      <SidebarMenuItem key={item.path}>
        <RenderItem {...{ item, sidebarAccordionRef }} />
      </SidebarMenuItem>
    ))
}

export { SidebarList }

export type { SidebarListProps, SidebarListRenderProps }
