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
  const value = (field.state.value ?? '') as string
  const selectedOption = options.find((opt) => opt.value === value)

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
          {options.map((option, index) => (
            <Fragment key={option.value}>
              <Field orientation='horizontal'>
                <RadioGroupItem
                  value={option.value}
                  aria-invalid={isInvalid}
                  id={`${field.name}[${index}]`}
                  tabIndex={0}
                />
                <FieldLabel htmlFor={`${field.name}[${index}]`} className='font-normal'>
                  {option.label}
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
