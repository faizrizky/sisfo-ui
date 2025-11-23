import type { PropsSingle, PropsMulti, PropsRange, DayPicker } from 'react-day-picker'
import type { Popover, PopoverContent } from '../popover'
import type { Button } from '../button'

export type DateMode = 'single' | 'multiple' | 'range'

export interface ModePropsMap {
  single: PropsSingle
  multiple: PropsMulti
  range: PropsRange
}

export interface DatePickerBaseProps {
  popover?: React.ComponentProps<typeof Popover>
  popoverTrigger?: React.ComponentProps<typeof Button>
  popoverContent?: React.ComponentProps<typeof PopoverContent>
}

export type CalendarProps = React.ComponentProps<typeof DayPicker>

export type DatePickerProps<T extends DateMode = 'single'> = DatePickerBaseProps &
  Omit<CalendarProps, keyof ModePropsMap[T]> &
  ModePropsMap[T] & {
    mode?: T
  }
