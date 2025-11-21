'use client'

import type {
  DayPicker,
  Modifiers,
  PropsMulti,
  PropsRange,
  PropsSingle,
  DateRange,
} from 'react-day-picker'
import { useState } from 'react'
import { isDateRange } from 'react-day-picker'
import { CalendarDays, X } from 'lucide-react'
import { Popover, PopoverContent, PopoverTrigger } from './popover'
import { cn } from './lib/utils'
import { Calendar } from './calendar'
import { Button } from './button'

interface BaseProps {
  popover?: React.ComponentProps<typeof Popover>
  popoverTrigger?: React.ComponentProps<typeof Button>
  popoverContent?: React.ComponentProps<typeof PopoverContent>
}
type CalendarProps = React.ComponentProps<typeof DayPicker>

type DateMode = 'single' | 'multiple' | 'range'
type ModeProps<T extends DateMode> = { mode: DateMode } & T extends 'single'
  ? PropsSingle
  : T extends 'multiple'
    ? PropsMulti
    : T extends 'range'
      ? PropsRange
      : never

type DatePickerProps<T extends DateMode> = BaseProps & CalendarProps & ModeProps<T>

function DatePicker<T extends DateMode = 'single'>({
  mode = 'single',
  selected,
  onSelect,
  popover,
  popoverTrigger = {
    children: 'Pilih Tanggal',
  },
  popoverContent,
  ...rest
}: DatePickerProps<T>) {
  const [open, setOpen] = useState(false)
  const stateOpen = popover?.open ?? open
  const setStateOpen = popover?.onOpenChange ?? setOpen

  let value = ''
  if (!selected) value = ''

  if (mode === 'single' && selected instanceof Date) {
    value = selected.toLocaleDateString()
  }

  if (mode === 'range' && isDateRange(selected)) {
    value = `${selected.from?.toLocaleDateString()} ${
      selected.to ? `s.d ${selected.to.toLocaleDateString()}` : ''
    }`
  }

  if (mode === 'multiple' && Array.isArray(selected) && selected.length > 0) {
    value = selected.map((item) => item.toLocaleDateString()).join(', ')
  }

  return (
    <Popover {...popover} open={stateOpen} onOpenChange={setStateOpen}>
      <PopoverTrigger asChild>
        <Button
          {...popoverTrigger}
          variant={popoverTrigger?.variant ?? 'outline'}
          aria-expanded={stateOpen}
          className={cn(
            'w-full justify-between font-normal in-data-[slot=popover-content]:text-[93.75%]',
            (!popoverTrigger?.variant || popoverTrigger?.variant === 'outline') &&
              'hover:bg-transparent',
            popoverTrigger?.className
          )}
        >
          <span className={cn(!value && 'opacity-60', 'truncate')}>
            {value || popoverTrigger?.children}
          </span>
          <div className='flex items-center gap-2.5'>
            {!!value && (
              <div
                className='cursor-pointer'
                onClick={(e) => {
                  e.stopPropagation()
                  // @ts-expect-error reset value
                  onSelect?.(null, null, null, e)
                }}
              >
                <X className='size-4' />
              </div>
            )}
            <CalendarDays className='opacity-50' />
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
          {...rest}
          mode={mode}
          // @ts-expect-error selected value as ModeProps<T>['selected']
          selected={selected}
          onSelect={(
            selected: ModeProps<T>['selected'],
            triggerDate: Date,
            modifiers: Modifiers,
            e: React.MouseEvent | React.KeyboardEvent
          ) => {
            // @ts-expect-error selected value as ModeProps<T>['selected']
            onSelect?.(selected, triggerDate, modifiers, e)
            if (mode === 'single') {
              setStateOpen(false)
            }
          }}
        />
      </PopoverContent>
    </Popover>
  )
}

export { DatePicker, type DateRange, type DatePickerProps }
