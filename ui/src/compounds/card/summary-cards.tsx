import * as React from 'react'
import { cn } from '~/lib/utils'
import { Card, CardContent } from '~/components/card'

interface SummaryCardsProps {
  items: {
    icon?: React.ReactNode
    label: string
    value: string | number
  }[]
  classNames?: Partial<
    Record<
      'root' | 'card' | 'cardContent' | 'icon' | 'label' | 'value',
      HTMLDivElement['className']
    >
  >
}

function SummaryCards({ items = [], classNames }: SummaryCardsProps) {
  return (
    <div
      className={cn(
        'grid grid-cols-1 gap-3 @lg/container-content:grid-cols-2 @lg/container-content:gap-6 @3xl/container-content:grid-cols-3 @5xl/container-content:grid-cols-4',
        classNames?.root
      )}
    >
      {items.map((item, index) => (
        <Card
          key={index}
          className={cn(
            'flex min-h-20 justify-center rounded-md border-0 p-5 shadow-none',
            classNames?.card
          )}
        >
          <CardContent
            className={cn('flex items-center justify-between gap-2 p-0', classNames?.cardContent)}
          >
            <div className='flex items-center gap-3'>
              <div
                className={cn(
                  'bg-primary flex h-10 w-10 shrink-0 items-center justify-center rounded-md p-2 text-white',
                  { hidden: !item.icon },
                  classNames?.icon
                )}
              >
                {item.icon}
              </div>
              <div className={cn('font-bold wrap-anywhere', classNames?.label)}>{item.label}</div>
            </div>
            <div
              className={cn(
                'max-w-1/3 shrink-0 text-right text-xl font-bold wrap-anywhere',
                classNames?.value
              )}
            >
              {item.value}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

export { SummaryCards }
