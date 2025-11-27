import type { BaseFieldComponentProps, DateFieldConfig } from '~/types/form'
import { default as dayjs } from 'dayjs'
import { DatePicker } from '~/compounds/picker/date-picker'
import { FieldWrapper } from '~/compounds/form/shared/field-wrapper'
import { FieldFeedback } from '~/compounds/form/shared/field-feedback'
import { FieldContent } from '~/compounds/form/shared/field-content'

export type DateFieldProps = BaseFieldComponentProps &
  Omit<DateFieldConfig, 'name' | 'label' | 'description' | 'type' | 'hide' | 'listeners'>

export const DateSingleField: React.FC<DateFieldProps> = ({
  field,
  label,
  description,
  isInvalid,
  isViewMode,
  required,
  placeholder,
  onSelect,
  datePickerProps,
}) => {
  const rawValue = field.state.value as Date | undefined
  const formattedValue = rawValue instanceof Date ? dayjs(rawValue).format('DD MMMM YYYY') : ''

  return (
    <FieldWrapper fieldName={field.name} label={label} required={required} isViewMode={isViewMode}>
      <FieldContent isViewMode={isViewMode} value={formattedValue} name={field.name}>
        <DatePicker
          {...datePickerProps}
          mode='single'
          popoverTrigger={{
            children: placeholder,
            ...datePickerProps?.popoverTrigger,
            id: field.name,
            'aria-invalid': isInvalid,
            tabIndex: 0,
          }}
          selected={rawValue}
          onSelect={(
            selected: Date | undefined,
            triggerDate: Date,
            modifiers: Record<string, boolean>,
            e: React.MouseEvent | React.KeyboardEvent
          ) => {
            field.handleChange(selected as any)
            onSelect?.(selected, triggerDate, modifiers, e)
          }}
          defaultMonth={datePickerProps?.defaultMonth ?? rawValue ?? new Date()}
        />
        <FieldFeedback isInvalid={isInvalid} errors={field.state.meta.errors}>
          {description}
        </FieldFeedback>
      </FieldContent>
    </FieldWrapper>
  )
}
