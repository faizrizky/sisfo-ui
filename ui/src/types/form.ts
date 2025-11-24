import type { DatePickerBaseProps, DatePickerProps } from '~/types/calendar'
import type { OnSelectHandler } from 'react-day-picker'
import type { useForm, AnyFieldApi } from '@tanstack/react-form'

export interface FieldOption {
  value: string
  label: string
}

export interface BaseFieldConfig {
  name: string
  label: string
  description?: string
  required?: boolean
  hide?: boolean
  listeners?: Parameters<ReturnType<typeof useForm>['Field']>[0]['listeners']
}

export type TextFieldConfig = BaseFieldConfig & {
  type: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url'
  placeholder?: string
  autoComplete?: string
  inputProps?: Omit<React.ComponentProps<'input'>, 'type' | 'name'>
}

export type TextareaFieldConfig = BaseFieldConfig & {
  type: 'textarea'
  placeholder?: string
  rows?: number
  textareaProps?: Omit<React.ComponentProps<'textarea'>, 'name'>
}

export type SelectFieldConfig = BaseFieldConfig & {
  type: 'select'
  options: FieldOption[]
  placeholder?: string
  onValueChange?: (value: string) => void
}

export type ComboboxFieldConfig = BaseFieldConfig & {
  type: 'combobox'
  options: FieldOption[]
  placeholder?: React.ReactNode
  placeholderSearch?: string
  onSelect?: (value: string) => void
}

export type CheckboxFieldConfig = BaseFieldConfig & {
  type: 'checkbox'
  options: FieldOption[]
  onCheckedChange?: (checked: boolean | 'indeterminate') => void
}

export type RadioFieldConfig = BaseFieldConfig & {
  type: 'radio'
  options: FieldOption[]
  onValueChange?: (value: string) => void
}

export type DateFieldConfig = BaseFieldConfig & {
  type: 'calendar'
  placeholder?: React.ReactNode
  onSelect?: OnSelectHandler<Date | undefined>
  popoverProps?: DatePickerBaseProps
  datePickerProps?: Omit<Partial<DatePickerProps<'single'>>, 'required' | 'mode'>
}

export type FieldConfig =
  | TextFieldConfig
  | TextareaFieldConfig
  | SelectFieldConfig
  | ComboboxFieldConfig
  | CheckboxFieldConfig
  | RadioFieldConfig
  | DateFieldConfig

export interface FormGroup {
  title?: string
  fields?: FieldConfig[]
  table?: {
    name: string
    fields: FieldConfig[]
  }
}

export interface FormFieldProps<F = ReturnType<typeof useForm>> {
  form: F
  groups: FormGroup[]
  submit?: React.ComponentProps<'button'> & { children?: React.ReactNode }
  cancel?: React.ComponentProps<'button'> & { children?: React.ReactNode }
  invalidFieldset?: boolean
  onSubmit?: React.FormEventHandler<HTMLFormElement>
  className?: string
}

export interface BaseFieldComponentProps {
  field: AnyFieldApi
  label: string
  description?: string
  isInvalid: boolean
  isViewMode: boolean
  required?: boolean
  options?: FieldOption[]
}
