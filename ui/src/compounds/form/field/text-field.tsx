import type { BaseFieldComponentProps, TextFieldConfig } from '~/types/form'
import { FieldWrapper } from '~/compounds/form/shared/field-wrapper'
import { FieldFeedback } from '~/compounds/form/shared/field-feedback'
import { FieldContent } from '~/compounds/form/shared/field-content'
import { Input } from '~/components/input'

export type TextFieldProps = BaseFieldComponentProps &
  Omit<TextFieldConfig, 'name' | 'label' | 'description' | 'hide' | 'listeners'>

export const TextField: React.FC<TextFieldProps> = ({
  field,
  label,
  description,
  isInvalid,
  isViewMode,
  required,
  placeholder,
  autoComplete = 'new-password',
  inputProps,
  type = 'text',
}) => {
  const value = (field.state.value ?? '') as string

  return (
    <FieldWrapper fieldName={field.name} label={label} required={required} isViewMode={isViewMode}>
      <FieldContent isViewMode={isViewMode} value={value} name={field.name}>
        <Input
          {...inputProps}
          type={type}
          id={field.name}
          name={field.name}
          value={value}
          placeholder={placeholder}
          autoComplete={autoComplete}
          onChange={(e) => {
            field.handleChange(e.target.value)
            inputProps?.onChange?.(e)
          }}
          aria-invalid={isInvalid}
        />
        <FieldFeedback isInvalid={isInvalid} errors={field.state.meta.errors}>
          {description}
        </FieldFeedback>
      </FieldContent>
    </FieldWrapper>
  )
}
