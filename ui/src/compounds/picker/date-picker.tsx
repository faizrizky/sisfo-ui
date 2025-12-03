import type { DatePickerProps } from '~/types'
import type { DateRange, Mode, Modifiers } from 'react-day-picker'
import { useState } from 'react'
import { CalendarDays, X } from 'lucide-react'
import { cn } from '~/lib/utils'
import { formatDateValue } from '~/compounds/picker/partials/helpers'
import { Popover, PopoverContent, PopoverTrigger } from '~/components/popover'
import { Calendar } from '~/components/calendar'
import { Button, ButtonLink } from '~/components/button'

export function DatePicker<T extends Mode>({
  mode = 'single' as T,
  selected,
  onSelect,
  popover,
  popoverTrigger,
  popoverContent,
  ...calendarProps
}: DatePickerProps<T>) {
  const [internalOpen, setInternalOpen] = useState(false)

  const isOpen = popover?.open ?? internalOpen
  const setIsOpen = popover?.onOpenChange ?? setInternalOpen

  const displayValue = formatDateValue(mode, selected)
  const placeholderText = popoverTrigger?.children ?? 'Pilih Tanggal'

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation()
    e.preventDefault()

    // @ts-expect-error Somehow react-day-picker can't see null while its value infer it
    onSelect?.(null, new Date(), {}, e)
  }

  const handleDateSelect = (
    newSelected: Date & Date[] & DateRange,
    triggerDate: Date,
    modifiers: Modifiers,
    e: React.MouseEvent | React.KeyboardEvent
  ) => {
    onSelect?.(newSelected, triggerDate, modifiers, e)

    // Auto-close for single date selection
    if (mode === 'single') setIsOpen(false)
  }

  return (
    <Popover {...popover} open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button
          {...popoverTrigger}
          variant={popoverTrigger?.variant ?? 'outline'}
          aria-expanded={isOpen}
          aria-label='Date picker'
          className={cn(
            'w-full justify-between font-normal',
            'in-data-[slot=popover-content]:text-[93.75%]',
            (!popoverTrigger?.variant || popoverTrigger?.variant === 'outline') &&
              'hover:bg-transparent',
            popoverTrigger?.className
          )}
        >
          <span className={cn('truncate', !displayValue && 'opacity-60')}>
            {displayValue || placeholderText}
          </span>

          <div className='flex items-center gap-2.5'>
            {displayValue && (
              <ButtonLink
                className='ounded-full size-6 transition-opacity hover:opacity-70'
                onClick={handleClear}
                aria-label='Clear date'
                href='#clear-date'
                variant='link'
                size='icon'
              >
                <X className='size-4' />
              </ButtonLink>
            )}
            <CalendarDays className='size-4 opacity-50' />
          </div>
        </Button>
      </PopoverTrigger>

      <PopoverContent
        align='start'
        sideOffset={4}
        {...popoverContent}
        className={cn('w-fit p-0', popoverContent?.className)}
      >
        <Calendar
          captionLayout='label'
          {...calendarProps}
          mode={mode}
          selected={selected}
          // @ts-expect-error Calendar follows `mode`, which impossible to match all properties during union props
          onSelect={handleDateSelect}
        />
      </PopoverContent>
    </Popover>
  )
}
