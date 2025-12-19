import type { BaseFieldComponentProps, SelectFieldConfig } from '~/types/form'
import { FORM_CONSTANTS } from '~/constants'
import { FieldWrapper } from '~/compounds/form/shared/field-wrapper'
import { FieldFeedback } from '~/compounds/form/shared/field-feedback'
import { FieldContent } from '~/compounds/form/shared/field-content'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '~/components/select'

export type SelectFieldProps = BaseFieldComponentProps &
  Omit<SelectFieldConfig, 'name' | 'label' | 'description' | 'type' | 'hide' | 'listeners'>

export const SelectField: React.FC<SelectFieldProps> = ({
  field,
  label,
  description,
  isInvalid,
  isViewMode,
  required,
  options = [],
  placeholder = FORM_CONSTANTS.SELECT_PLACEHOLDER,
  triggerProps,
  onValueChange,
}) => {
  const value = String(field.state.value ?? '')
  const currentOptions = options.map((opt) => ({ ...opt, value: String(opt.value || '') }))
  const selectedOption = currentOptions.find((opt) => opt.value === value)

  return (
    <FieldWrapper fieldName={field.name} label={label} required={required} isViewMode={isViewMode}>
      <FieldContent isViewMode={isViewMode} value={selectedOption?.label} name={field.name}>
        <Select
          name={field.name}
          value={value}
          onValueChange={(val) => {
            if (val === '#') {
              field.handleChange('')
              onValueChange?.('')
              return
            }

            field.handleChange(val)
            onValueChange?.(val)
          }}
        >
          <SelectTrigger {...triggerProps} id={field.name} aria-invalid={isInvalid}>
            <SelectValue placeholder={placeholder} />
          </SelectTrigger>
          <SelectContent>
            {[{ value: '#', label: placeholder }, ...currentOptions].map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <FieldFeedback isInvalid={isInvalid} errors={field.state.meta.errors}>
          {description}
        </FieldFeedback>
      </FieldContent>
    </FieldWrapper>
  )
}
