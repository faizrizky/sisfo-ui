import type { BaseFieldComponentProps, TextareaFieldConfig } from '../types'
import { FieldWrapper } from '../shared/field-wrapper'
import { FieldFeedback } from '../shared/field-feedback'
import { FieldContent } from '../shared/field-content'
import { FORM_CONSTANTS } from '../constants'
import { Textarea } from '../../textarea'
import { cn } from '../../lib/utils'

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
  textareaProps,
}) => {
  const value = (field.state.value ?? '') as string

  return (
    <FieldWrapper fieldName={field.name} label={label} required={required} isViewMode={isViewMode}>
      <FieldContent isViewMode={isViewMode} value={value} name={field.name}>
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
      </FieldContent>
    </FieldWrapper>
  )
}
