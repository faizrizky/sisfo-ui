import type { BaseFieldComponentProps, ComboboxFieldConfig } from '../types'
import { FieldWrapper } from '../shared/field-wrapper'
import { FieldFeedback } from '../shared/field-feedback'
import { FieldContent } from '../shared/field-content'
import { Combobox } from '../../combobox'

export type ComboboxFieldProps = BaseFieldComponentProps &
  Omit<ComboboxFieldConfig, 'name' | 'label' | 'description' | 'type' | 'hide' | 'listeners'>

export const ComboboxField: React.FC<ComboboxFieldProps> = ({
  field,
  label,
  description,
  isInvalid,
  isViewMode,
  required,
  options = [],
  placeholder,
  placeholderSearch,
  onSelect,
}) => {
  const value = (field.state.value ?? '') as string
  const selectedOption = options.find((opt) => opt.value === value)

  return (
    <FieldWrapper fieldName={field.name} label={label} required={required} isViewMode={isViewMode}>
      <FieldContent isViewMode={isViewMode} value={selectedOption?.label} name={field.name}>
        <Combobox
          command={{ defaultValue: value || '-' }}
          commandInput={{ placeholder: placeholderSearch }}
          popoverTrigger={{
            id: field.name,
            'aria-invalid': isInvalid,
            children: placeholder,
          }}
          items={options}
          selected={value}
          onSelect={(val) => {
            field.handleChange(val)
            onSelect?.(val)
          }}
        />
        <FieldFeedback isInvalid={isInvalid} errors={field.state.meta.errors}>
          {description}
        </FieldFeedback>
      </FieldContent>
    </FieldWrapper>
  )
}
