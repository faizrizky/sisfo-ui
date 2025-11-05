import type {
  DateRange,
  DayPickerProps,
  Modifiers,
  PropsMulti,
  PropsRange,
  PropsSingle,
} from 'react-day-picker'
import { useState } from 'react'
import { isDateRange } from 'react-day-picker'
import { CalendarDays, X } from 'lucide-react'
import { default as dayjs } from 'dayjs'
import { Popover, PopoverContent, PopoverTrigger } from '$/ui/popover'
import { Calendar } from '$/ui/calendar'
import { Button } from '$/ui/button'
import { cn } from '$/lib/utils'

interface CalendarProps {
  placeholder?: string
  errorMessage?: string
  className?: HTMLButtonElement['className']
  disabled?: HTMLButtonElement['disabled']
  id?: HTMLButtonElement['id']
  name?: HTMLButtonElement['name']
  mode?: DayPickerProps['mode']
  'aria-invalid'?: boolean
}

interface CalendarModeKeyProps {
  single: PropsSingle
  multiple: PropsMulti
  range: PropsRange
}

interface CalendarSelectedKeyProps {
  single: Date
  multiple: Date[]
  range: DateRange
}

type TCalendar<T extends keyof CalendarModeKeyProps> = CalendarProps &
  Omit<DayPickerProps, 'className' | 'selected' | 'disabled'> &
  CalendarModeKeyProps[T] & {
    selected?: CalendarSelectedKeyProps[T]
    disabledDate?: DayPickerProps['disabled']
  }

function InputCalendar<T extends keyof CalendarModeKeyProps>({
  placeholder = 'Pilih Tanggal',
  className,
  disabled,
  id,
  name,
  mode = 'single',
  selected,
  onSelect,
  'aria-invalid': ariaInvalid,
  disabledDate,
  ...restProps
}: TCalendar<T>) {
  const [open, setOpen] = useState(false)

  let value = ''
  if (!selected) value = ''

  if (mode === 'single' && selected instanceof Date) {
    value = dayjs(selected).format('DD/MM/YYYY')
  }

  if (mode === 'range' && isDateRange(selected)) {
    value = `${dayjs(selected.from).format('DD/MM/YYYY')} ${
      selected.to ? `s.d ${dayjs(selected.to).format('DD/MM/YYYY')}` : ''
    }`
  }

  if (mode === 'multiple' && Array.isArray(selected) && selected.length > 0) {
    value = selected.map((item) => dayjs(item).format('DD/MM/YYYY')).join(', ')
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          id={id}
          name={name}
          type='button'
          variant='outline'
          aria-invalid={ariaInvalid}
          className={cn(
            'aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive flex justify-between font-normal hover:bg-white',
            { 'text-muted-foreground hover:text-muted-foreground': !value },
            {
              'border-ring ring-ring/50 ring-[3px]': open,
            },
            className
          )}
          disabled={disabled}
        >
          <span className='truncate' title={value || ''}>
            {value || placeholder}
          </span>

          <div className='flex items-center gap-2'>
            {value && (
              <span
                className='opacity-50 hover:cursor-pointer hover:opacity-100'
                onClick={(e) => {
                  e.preventDefault()
                  // @ts-expect-error only send selected value
                  onSelect?.(null)
                }}
              >
                <X />
              </span>
            )}
            <CalendarDays className='opacity-50' />
          </div>
        </Button>
      </PopoverTrigger>
      <PopoverContent className='w-auto p-0' align='start'>
        <Calendar
          {...restProps}
          disabled={disabledDate}
          mode={mode}
          selected={selected as never}
          onSelect={(
            selected: PropsSingle['selected'] | PropsMulti['selected'] | PropsRange['selected'],
            triggerDate: Date,
            modifiers: Modifiers,
            e: React.MouseEvent | React.KeyboardEvent
          ) => {
            // @ts-expect-error only send selected value
            onSelect?.(selected, triggerDate, modifiers, e)

            if (mode === 'single') setOpen(false)
          }}
          captionLayout='dropdown'
        />
      </PopoverContent>
    </Popover>
  )
}

export { InputCalendar, type TCalendar }
