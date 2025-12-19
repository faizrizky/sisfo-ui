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
  const value = ((field.state.value ?? []) as unknown[]).map(String)
  const currentOptions = options.map((opt) => ({ ...opt, value: String(opt.value || '') }))
  const displayValue = value
    .map((val) => currentOptions.find((opt) => opt.value === val)?.label)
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
          {currentOptions.map(({ value: val, label, ...option }, index) => (
            <Field key={val} orientation='horizontal'>
              <Checkbox
                {...option}
                id={`${field.name}[${index}]`}
                name={field.name}
                aria-invalid={isInvalid}
                checked={value.includes(val)}
                onCheckedChange={(checked) => {
                  if (checked) {
                    field.pushValue(val)
                  } else {
                    const idx = value.indexOf(val)
                    if (idx > -1) {
                      field.removeValue(idx)
                    }
                  }

                  // For each callback
                  option.onCheckedChange?.(checked)

                  // For outer callback
                  onCheckedChange?.(checked)
                }}
              />
              <FieldLabel htmlFor={`${field.name}[${index}]`} className='font-normal'>
                {label}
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
