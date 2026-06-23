import type { DatePickerBaseProps, DatePickerProps } from '~/types/calendar'
import type { TooltipContent } from '~/components/tooltip'
import type { CommandInput, CommandItem } from '~/components/command'
import type { ButtonProps } from '~/components/button'
import type { OnSelectHandler } from 'react-day-picker'
import type { useForm, AnyFieldApi } from '@tanstack/react-form'
import type { SelectTriggerProps } from '@radix-ui/react-select'
import type { RadioGroupItemProps } from '@radix-ui/react-radio-group'
import type { CheckboxProps } from '@radix-ui/react-checkbox'

export interface FieldOption {
  value: string
  label: string
}

export interface FieldFileOption {
  url: string
  name: string
  id: string
  type?: string
  file?: File
  isNew?: boolean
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
  type: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url' | 'hidden' | 'file'
  placeholder?: string
  autoComplete?: string
  inputProps?: Omit<React.ComponentProps<'input'>, 'type' | 'name'>
  inlineButtonProps?: ButtonProps
  withCopyText?: boolean
  tooltip?: string | React.ComponentProps<typeof TooltipContent>
  previewRender?: (value: string) => React.ReactNode
}

export type FileFieldConfig = BaseFieldConfig & {
  type: 'files'
  maxFilesSizeInMB?: number
  maxFiles?: number
  onUploadFile?: (config: FieldFileOption[]) => Promise<FieldFileOption[]> | FieldFileOption[]
  onRemoveFile?: (config: FieldFileOption) => void
  headline?: string
  placeholder?: string
  inputProps?: Omit<React.ComponentPropsWithoutRef<'input'>, 'type' | 'name'>
  buttonProps?: Omit<ButtonProps, 'type'>
  withFilesPreview?: boolean
  renderPreviewToolbar?: (props: FieldFileOption) => React.ReactNode
  renderPreviewVideo?: (value: string, ref: React.Ref<HTMLVideoElement>) => React.ReactNode
}

export type TextareaFieldConfig = BaseFieldConfig & {
  type: 'textarea'
  placeholder?: string
  rows?: number
  maxLines?: number
  textareaProps?: Omit<React.ComponentProps<'textarea'>, 'name'>
}

export type SelectFieldConfig = BaseFieldConfig & {
  type: 'select'
  options: FieldOption[]
  placeholder?: string
  triggerProps?: SelectTriggerProps
  onValueChange?: (value: string) => void
}

export type ComboboxFieldConfig = BaseFieldConfig & {
  type: 'combobox'
  options: (FieldOption & React.ComponentProps<typeof CommandItem>)[]
  placeholder?: React.ReactNode
  /**
   * @deprecated Use `inputProps` instead
   */
  placeholderSearch?: string
  searchByValue?: boolean
  triggerProps?: ButtonProps
  inputProps?: React.ComponentProps<typeof CommandInput>
  onSelect?: (value: string) => void
  defaultPrevented?: boolean
  onPreventDefault?: (value: string) => void
}

export type CheckboxFieldConfig = BaseFieldConfig & {
  type: 'checkbox'
  options: (FieldOption & CheckboxProps)[]
  onCheckedChange?: (checked: boolean | 'indeterminate') => void
}

export type RadioFieldConfig = BaseFieldConfig & {
  type: 'radio'
  options: (FieldOption & RadioGroupItemProps)[]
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
  | FileFieldConfig
  | SelectFieldConfig
  | ComboboxFieldConfig
  | CheckboxFieldConfig
  | RadioFieldConfig
  | DateFieldConfig

export type FieldType = FieldConfig['type']

export interface FormGroup {
  column?: 1 | 2
  title?: string
  hide?: boolean
  fields?: FieldConfig[]
  table?: {
    name: string
    fields: FieldConfig[]
    addButtonProps?: ButtonProps
    removeActionProps?: ButtonProps
  }
}

export interface FormFieldProps<F = ReturnType<typeof useForm>> {
  form: F
  groups: FormGroup[]
  submit?: ButtonProps
  cancel?: ButtonProps & { requireConfirm?: boolean; onModalCancel?: (e: Event) => void }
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
  maxLines?: number
}
