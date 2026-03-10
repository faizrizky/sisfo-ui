'use client'

import { usePathname } from 'next/navigation'
import { default as Link } from 'next/link'
import { BookOpen, DraftingCompass } from 'lucide-react'
import { SidebarLayout } from '@sisfo-remake/ui/src'
import { cn } from '@/lib/utils'

export default function ClientWrapper({ children }: React.PropsWithChildren) {
  const pathname = usePathname()

  return (
    <SidebarLayout
      logo={
        <Link
          href='/'
          onClick={(e) => (pathname === '/' ? e.preventDefault() : void 0)}
          className='flex flex-col text-left group-data-[state=collapsed]:mt-14 group-data-[state=collapsed]:mb-4'
        >
          <img src='/logo.png' className='size-11 origin-center scale-120' alt='Logo' />
          <img
            src='/title.png'
            alt='Logo Title'
            className='mt-4 group-data-[state=collapsed]:hidden'
          />
          <span className='sr-only'>
            STUDENT INFORMATION SYSTEM - BADIKLAT KEMHAN PUSDIKLAT BAHASA
          </span>
        </Link>
      }
      props={{
        sidebarList: { buttonClasses: cn('gap-3') },
        sidebarHeaderGroup: {
          className: cn('relative flex-row p-5'),
        },
        sidebarContentGroup: {
          className: cn('p-5'),
        },
        sidebarProvider: {
          style: {
            '--sidebar-width-icon': '5.3125rem',
          } as React.CSSProperties,
        },
        trigger: {
          menuIcon: (
            <svg
              width='16'
              height='12'
              viewBox='0 0 16 12'
              fill='none'
              xmlns='http://www.w3.org/2000/svg'
            >
              <path
                d='M0 12V9.66715H16V12H0ZM0 7.16643V4.83357H16V7.16643H0ZM0 2.33285V0H16V2.33285H0Z'
                fill='currentColor'
              />
            </svg>
          ),
          className: cn(
            'bg-primary size-7 rounded-sm hover:bg-primary/80 hover:text-primary-foreground text-primary-foreground absolute top-7 right-5 shadow-xl group-data-[state=collapsed]:right-7'
          ),
        },
        triggerMobile: {
          menuIcon: (
            <svg
              width='16'
              height='12'
              viewBox='0 0 16 12'
              fill='none'
              xmlns='http://www.w3.org/2000/svg'
            >
              <path
                d='M0 12V9.66715H16V12H0ZM0 7.16643V4.83357H16V7.16643H0ZM0 2.33285V0H16V2.33285H0Z'
                fill='currentColor'
              />
            </svg>
          ),
          className: cn(
            'bg-primary size-7 rounded-sm hover:bg-primary/80 hover:text-primary-foreground text-primary-foreground shadow-xl'
          ),
        },
        triggerMobileContainer: { className: cn('p-5') },
      }}
      items={[
        {
          title: (
            <p className='mb-1 font-bold uppercase group-data-[state=collapsed]:hidden'>Docs</p>
          ),
          menus: [
            { path: '/overview', aliases: 'Overview', icon: <BookOpen /> },
            {
              path: '/components',
              aliases: 'Components',
              icon: <DraftingCompass />,
              child: [
                {
                  path: '/table',
                  aliases: 'Table',
                },
                {
                  path: '/form',
                  aliases: 'Form',
                },
                {
                  path: '/dialog',
                  aliases: 'Dialog',
                },
                {
                  path: '/summary-cards',
                  aliases: 'Summary Cards',
                },
                {
                  path: '/expanded-rows',
                  aliases: 'Table Expandable Rows',
                },
                {
                  path: '/badge',
                  aliases: 'Badge',
                },
                {
                  path: '/icon',
                  aliases: 'Icon',
                },
              ],
            },
          ],
        },
      ]}
    >
      {children}
    </SidebarLayout>
  )
}
