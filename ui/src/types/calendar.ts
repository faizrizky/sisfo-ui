import type { Popover, PopoverContent } from '~/components/popover'
import type { Button } from '~/components/button'
import type {
  PropsSingle,
  PropsMulti,
  PropsRange,
  PropsBase,
  DayPicker,
  PropsSingleRequired,
  PropsMultiRequired,
  PropsRangeRequired,
  Mode,
} from 'react-day-picker'

export interface ModePropsMap {
  single: Omit<PropsBase, 'mode'> & (PropsSingle | PropsSingleRequired) & { mode: 'single' }
  multiple: Omit<PropsBase, 'mode'> & (PropsMulti | PropsMultiRequired) & { mode: 'multiple' }
  range: Omit<PropsBase, 'mode'> & (PropsRange | PropsRangeRequired) & { mode: 'range' }
}

export type CalendarProps = React.ComponentProps<typeof DayPicker>

export interface DatePickerBaseProps {
  popover?: React.ComponentProps<typeof Popover>
  popoverTrigger?: React.ComponentProps<typeof Button>
  popoverContent?: React.ComponentProps<typeof PopoverContent>
}

export type DatePickerProps<T extends Mode> = DatePickerBaseProps &
  Omit<CalendarProps, keyof ModePropsMap[T]> &
  ModePropsMap[T]
