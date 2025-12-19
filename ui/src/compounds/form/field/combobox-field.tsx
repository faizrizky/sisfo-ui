import type { BaseFieldComponentProps, ComboboxFieldConfig } from '~/types/form'
import { FieldWrapper } from '~/compounds/form/shared/field-wrapper'
import { FieldFeedback } from '~/compounds/form/shared/field-feedback'
import { FieldContent } from '~/compounds/form/shared/field-content'
import { Combobox } from '~/components/combobox'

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
  triggerProps,
  inputProps,
  onSelect,
}) => {
  const value = String(field.state.value ?? '')
  const currentOptions = options.map((opt) => ({ ...opt, value: String(opt.value || '') }))
  const selectedOption = currentOptions.find((opt) => opt.value === value)

  return (
    <FieldWrapper fieldName={field.name} label={label} required={required} isViewMode={isViewMode}>
      <FieldContent isViewMode={isViewMode} value={selectedOption?.label} name={field.name}>
        <Combobox
          command={{ defaultValue: value || '-' }}
          commandInput={{ placeholder: placeholderSearch, ...inputProps }}
          popoverTrigger={{
            id: field.name,
            'aria-invalid': isInvalid,
            children: placeholder,
            ...triggerProps,
          }}
          items={currentOptions}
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
