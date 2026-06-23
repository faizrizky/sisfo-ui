import type { BaseFieldComponentProps, TextareaFieldConfig } from '~/types/form'
import { cn } from '~/lib/utils'
import { FORM_CONSTANTS } from '~/constants'
import { FieldWrapper } from '~/compounds/form/shared/field-wrapper'
import { FieldFeedback } from '~/compounds/form/shared/field-feedback'
import { FieldContentTextarea } from '~/compounds/form/shared/field-content-textarea'
import { Textarea } from '~/components/textarea'

export type TextareaFieldProps = BaseFieldComponentProps &
  Omit<TextareaFieldConfig, 'name' | 'label' | 'description' | 'type' | 'hide' | 'listeners'>

export const TextareaField: React.FC<TextareaFieldProps> = ({
  field,
  label,
  description,
  isInvalid,
  isViewMode,
  required,
  placeholder,
  rows,
  maxLines = 4,
  textareaProps,
}) => {
  const value = (field.state.value ?? '') as string

  return (
    <FieldWrapper fieldName={field.name} label={label} required={required} isViewMode={isViewMode}>
      <FieldContentTextarea
        isViewMode={isViewMode}
        value={value}
        name={field.name}
        maxLines={maxLines}
      >
        <Textarea
          {...textareaProps}
          id={field.name}
          name={field.name}
          value={value}
          placeholder={placeholder}
          rows={rows}
          onChange={(e) => {
            field.handleChange(e.target.value)
            textareaProps?.onChange?.(e)
          }}
          aria-invalid={isInvalid}
          className={cn(FORM_CONSTANTS.TEXTAREA_MIN_HEIGHT, textareaProps?.className)}
        />
        <FieldFeedback isInvalid={isInvalid} errors={field.state.meta.errors}>
          {description}
        </FieldFeedback>
      </FieldContentTextarea>
    </FieldWrapper>
  )
}
