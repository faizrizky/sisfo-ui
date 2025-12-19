import type { BaseFieldComponentProps, RadioFieldConfig } from '~/types/form'
import { Fragment } from 'react/jsx-runtime'
import { RequiredAsterisk } from '~/compounds/form/shared/field-required'
import { FieldFeedback } from '~/compounds/form/shared/field-feedback'
import { FieldEyebrow } from '~/compounds/form/shared/field-eyebrow'
import { FieldContent } from '~/compounds/form/shared/field-content'
import { RadioGroup, RadioGroupItem } from '~/components/radio-group'
import { Field, FieldLabel } from '~/components/field'

type RadioFieldProps = BaseFieldComponentProps &
  Omit<RadioFieldConfig, 'name' | 'label' | 'description' | 'type' | 'hide' | 'listeners'>

export const RadioField: React.FC<RadioFieldProps> = ({
  field,
  label,
  description,
  isInvalid,
  isViewMode,
  required,
  options = [],
  onValueChange,
}) => {
  const value = String(field.state.value ?? '')
  const currentOptions = options.map((opt) => ({ ...opt, value: String(opt.value || '') }))
  const selectedOption = currentOptions.find((opt) => opt.value === value)

  return (
    <Field
      data-invalid={false}
      className='*:text-left *:first:cursor-default *:first:gap-0.5 *:first:select-none in-data-[form-preview=true]:md:@min-[1080px]/field-group:grid in-data-[form-preview=true]:md:@min-[1080px]/field-group:grid-cols-[223px_1fr] in-data-[form-preview=true]:md:@min-[1080px]/field-group:items-start in-data-[form-preview=true]:md:@min-[1080px]/field-group:gap-x-6'
    >
      <FieldEyebrow>
        {label}
        {required && !isViewMode && <RequiredAsterisk />}
      </FieldEyebrow>
      <FieldContent isViewMode={isViewMode} value={selectedOption?.label} name={field.name}>
        <RadioGroup
          name={field.name}
          value={value}
          onValueChange={(val) => {
            field.handleChange(val)
            onValueChange?.(val)
          }}
        >
          {currentOptions.map(({ value, label, ...option }, index) => (
            <Fragment key={value}>
              <Field orientation='horizontal'>
                <RadioGroupItem
                  {...option}
                  value={value}
                  aria-invalid={isInvalid}
                  id={`${field.name}[${index}]`}
                />
                <FieldLabel htmlFor={`${field.name}[${index}]`} className='font-normal'>
                  {label}
                </FieldLabel>
              </Field>
            </Fragment>
          ))}
        </RadioGroup>
        <FieldFeedback isInvalid={isInvalid} errors={field.state.meta.errors}>
          {description}
        </FieldFeedback>
      </FieldContent>
    </Field>
  )
}
