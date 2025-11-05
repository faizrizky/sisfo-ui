import type { OnSelectHandler, PropsMulti, PropsRange, PropsSingle } from 'react-day-picker'
import type * as RadioGroupPrimitive from '@radix-ui/react-radio-group'
import type * as CheckboxPrimitive from '@radix-ui/react-checkbox'
import type { TCalendar } from '$/ui/input-calendar'
import type { ComboboxItem, ComboboxProps } from '$/ui/combobox'

interface InputOption {
  value: string
  label: string
}

// textarea props
type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement>

// radio props
type RadioProps = React.ComponentProps<typeof RadioGroupPrimitive.Root> & {
  options: InputOption[]
}

// select props
type SelectProps = ComboboxProps<ComboboxItem>

type CalendarModeType = 'single' | 'multiple' | 'range'

// calendar props
type BaseCalendarProps<T extends CalendarModeType> = Omit<
  TCalendar<T>,
  'mode' | 'selected' | 'onSelect'
>

type DateProps = BaseCalendarProps<CalendarModeType> & {
  selected?: PropsSingle['selected']
  onSelect?: OnSelectHandler<PropsSingle['selected']>
}

type DateMultipleProps = BaseCalendarProps<CalendarModeType> & {
  selected?: PropsMulti['selected']
  onSelect?: OnSelectHandler<PropsMulti['selected']>
}

type DateRangeProps = BaseCalendarProps<CalendarModeType> & {
  selected?: PropsRange['selected']
  onSelect?: OnSelectHandler<PropsRange['selected']>
}

// default input props
type InputProps = Omit<React.ComponentPropsWithRef<'input'>, 'type'> & {
  id: string
  name: string
}

// checkbox props
type CheckboxProps = Omit<
  React.ComponentProps<typeof CheckboxPrimitive.Root>,
  'checked' | 'onCheckedChange' | 'type'
> & {
  options: InputOption[]
  checked?: string[]
  onCheckedChange?: (val: string[]) => void
}

// avatar props
interface AvatarProps {
  id: React.ComponentPropsWithRef<'input'>['id']
  name: React.ComponentPropsWithRef<'input'>['name']
  value?: File
  onChange?: (val: File | null) => void
  placeholder?: string | React.ReactNode
  className?: {
    wrapper?: HTMLDivElement['className']
    placeholder?: HTMLDivElement['className']
  }
  accept?: React.ComponentPropsWithRef<'input'>['accept']
  description?: React.ReactNode
}

type DefaultInputType =
  | 'number'
  | 'button'
  | 'search'
  | 'select'
  | 'time'
  | 'image'
  | 'text'
  | 'color'
  | 'tel'
  | 'url'
  | 'email'
  | 'submit'
  | 'reset'
  | 'range'
  | 'month'
  | 'datetime-local'
  | 'file'
  | 'password'
  | 'week'

type InputControllerProps = {
  textarea: TextareaProps
  radio: RadioProps
  select: SelectProps
  checkbox: CheckboxProps
  avatar: AvatarProps
  date: DateProps
  'date-multiple': DateMultipleProps
  'date-range': DateRangeProps
} & Record<DefaultInputType, InputProps>

export type {
  InputOption,
  TextareaProps,
  RadioProps,
  SelectProps,
  DateProps,
  DateMultipleProps,
  DateRangeProps,
  InputProps,
  CheckboxProps,
  AvatarProps,
  DefaultInputType,
  InputControllerProps,
}
