'use client'

import type { TableViewSearchProps } from '~/components/table'
import type { AccordionMultipleProps, AccordionSingleProps } from '@radix-ui/react-accordion'
import { default as React } from 'react'
import { ChevronDownIcon } from 'lucide-react'
import { cn } from '~/lib/utils'
import { TableViewSearch } from '~/components/table'
import { Button } from '~/components/button'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '~/components/accordion'

interface AccordionTypeMode {
  single: AccordionSingleProps
  multiple: AccordionMultipleProps
}

type BaseAccordionProps = React.ComponentProps<typeof Accordion>

interface AccordionListProps<T extends BaseAccordionProps['type']> {
  accordion?: Partial<AccordionTypeMode[T]>
  accordionItem?: React.ComponentProps<typeof AccordionItem>
  accordionTrigger?: React.ComponentProps<typeof AccordionTrigger>
  accordionContent?: React.ComponentProps<typeof AccordionContent>
  items: {
    value: string
    title: string
    content: React.ComponentProps<typeof AccordionContent>['children']
  }[]
  search?: TableViewSearchProps
}

function AccordionList<T extends BaseAccordionProps['type']>({
  accordion = {},
  accordionItem,
  accordionTrigger,
  accordionContent,
  items = [],
  search,
}: AccordionListProps<T>) {
  const type = ('type' in accordion ? accordion.type : 'single') as T

  const accordionProps = {
    ...accordion,
    type,
    ...(type === 'single'
      ? { collapsible: 'collapsible' in accordion ? accordion.collapsible : true }
      : {}),
  } as BaseAccordionProps

  const { placeholder = 'Cari', searchKey = 'q', ...rest } = search ?? {}

  return (
    <>
      {!!search && (
        <div className='@container/table-container mb-5 flex justify-end'>
          <TableViewSearch {...rest} placeholder={placeholder} searchKey={searchKey} />
        </div>
      )}

      <Accordion
        {...accordionProps}
        className={cn('gap flex w-full flex-col gap-5', accordionProps?.className)}
      >
        {items.map(({ value, title, content }, index) => (
          <AccordionItem
            {...accordionItem}
            key={`${title}-${index}`}
            value={value}
            className={cn(
              'border-foreground rounded-[10px] border last:border-b',
              accordionItem?.className
            )}
          >
            <AccordionTrigger
              {...accordionTrigger}
              asChild
              className={cn('p-5', accordionTrigger?.className)}
            >
              <div className='group flex justify-between'>
                <Button
                  variant='ghost'
                  className='h-fit flex-1 justify-start rounded-none p-0 text-left text-lg font-bold wrap-anywhere whitespace-normal hover:bg-transparent'
                >
                  {title}
                </Button>
                <ChevronDownIcon className='size-4 shrink-0 transition-transform duration-200 group-data-[state=open]:rotate-180' />
              </div>
            </AccordionTrigger>
            <AccordionContent
              {...accordionContent}
              className={cn(
                'flex flex-col gap-4 px-5 pb-5 text-balance',
                accordionContent?.className
              )}
            >
              {content}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </>
  )
}

export type { AccordionListProps }

export { AccordionList }
