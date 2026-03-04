import type { BaseFieldComponentProps, ComboboxFieldConfig } from '~/types/form'
import { FieldWrapper } from '~/compounds/form/shared/field-wrapper'
import { FieldFeedback } from '~/compounds/form/shared/field-feedback'
import { FieldContent } from '~/compounds/form/shared/field-content'
import { Combobox } from '~/components/combobox'

export type ComboboxFieldProps = BaseFieldComponentProps &
  Omit<ComboboxFieldConfig, 'name' | 'label' | 'description' | 'type' | 'hide' | 'listeners'> & {
    searchByValue?: boolean
  }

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
  searchByValue,
  onSelect,
  ...comboboxProps
}) => {
  const value = (field.state.value ?? '') as string
  const selectedOption = options.find((opt) => opt.value === value)

  return (
    <FieldWrapper fieldName={field.name} label={label} required={required} isViewMode={isViewMode}>
      <FieldContent isViewMode={isViewMode} value={selectedOption?.label} name={field.name}>
        <Combobox
          searchByValue={searchByValue}
          command={{ defaultValue: value || '-' }}
          commandInput={{ placeholder: placeholderSearch, ...inputProps }}
          popoverTrigger={{
            id: field.name,
            'aria-invalid': isInvalid,
            children: placeholder,
            ...triggerProps,
          }}
          items={options}
          selected={value}
          onSelect={(val) => {
            field.handleChange(val)
            onSelect?.(val)
          }}
          {...comboboxProps}
        />
        <FieldFeedback isInvalid={isInvalid} errors={field.state.meta.errors}>
          {description}
        </FieldFeedback>
      </FieldContent>
    </FieldWrapper>
  )
}
