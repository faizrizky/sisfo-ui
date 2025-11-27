import type { BaseFieldComponentProps, CheckboxFieldConfig } from '~/types/form'
import { RequiredAsterisk } from '~/compounds/form/shared/field-required'
import { FieldFeedback } from '~/compounds/form/shared/field-feedback'
import { FieldEyebrow } from '~/compounds/form/shared/field-eyebrow'
import { FieldContent } from '~/compounds/form/shared/field-content'
import { Field, FieldGroup, FieldLabel } from '~/components/field'
import { Checkbox } from '~/components/checkbox'

export type CheckboxFieldProps = BaseFieldComponentProps &
  Omit<CheckboxFieldConfig, 'name' | 'label' | 'description' | 'type' | 'hide' | 'listeners'>

export const CheckboxField: React.FC<CheckboxFieldProps> = ({
  field,
  label,
  description,
  isInvalid,
  isViewMode,
  required,
  options = [],
  onCheckedChange,
}) => {
  const value = (field.state.value ?? []) as string[]
  const displayValue = value
    .map((val) => options.find((opt) => opt.value === val)?.label)
    .filter(Boolean)
    .join(', ')

  return (
    <Field
      data-invalid={false}
      className='*:text-left *:first:cursor-default *:first:gap-0.5 *:first:select-none in-data-[form-preview=true]:md:@min-[1080px]/field-group:grid in-data-[form-preview=true]:md:@min-[1080px]/field-group:grid-cols-[223px_1fr] in-data-[form-preview=true]:md:@min-[1080px]/field-group:items-start in-data-[form-preview=true]:md:@min-[1080px]/field-group:gap-x-6'
    >
      <FieldEyebrow>
        {label}
        {required && !isViewMode && <RequiredAsterisk />}
      </FieldEyebrow>
      <FieldContent isViewMode={isViewMode} value={displayValue} name={field.name}>
        <FieldGroup className='gap-1.5'>
          {options.map((option, index) => (
            <Field key={option.value} orientation='horizontal'>
              <Checkbox
                id={`${field.name}[${index}]`}
                name={field.name}
                aria-invalid={isInvalid}
                checked={value.includes(option.value)}
                tabIndex={0}
                onCheckedChange={(checked) => {
                  if (checked) {
                    field.pushValue(option.value as never)
                  } else {
                    const idx = value.indexOf(option.value)
                    if (idx > -1) {
                      field.removeValue(idx)
                    }
                  }
                  onCheckedChange?.(checked)
                }}
              />
              <FieldLabel htmlFor={`${field.name}[${index}]`} className='font-normal'>
                {option.label}
              </FieldLabel>
            </Field>
          ))}
        </FieldGroup>
        <FieldFeedback isInvalid={isInvalid} errors={field.state.meta.errors}>
          {description}
        </FieldFeedback>
      </FieldContent>
    </Field>
  )
}
