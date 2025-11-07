import type { DeepKeys, DeepValue, FieldListeners } from '@tanstack/react-form'
import { Fragment } from 'react/jsx-runtime'
import { useForm } from '@tanstack/react-form'
import { cn } from '$/lib/utils'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '$/components/select'
import { RadioGroup, RadioGroupItem } from '$/components/radio-group'
import { Input } from '$/components/input'
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
  FieldTitle,
} from '$/components/field'
import { Combobox } from '$/components/combobox'
import { Checkbox } from '$/components/checkbox'
import { Button } from '$/components/button'

interface FieldFormFieldOption {
  value: string
  label: string
}

interface FieldFormProps<in out T, K = T extends { defaultValues: infer C } ? C : never>
  extends React.ComponentProps<'form'> {
  option: T
  groups: {
    title?: string
    fields?: ({
      type: string
      name: string
      label: string
      hide?: boolean
      description?: string
      listeners?: FieldListeners<K, DeepKeys<T>, DeepValue<K, DeepKeys<T>>>
      options?: FieldFormFieldOption[]
    } & Record<string, unknown>)[]
  }[]
  config?: { invalidFieldset?: boolean }
  submit?: React.ComponentProps<typeof Button>
}

interface FormResolverProps extends Record<string, unknown> {
  type: string
  label: string
  description?: string
  field: Parameters<Parameters<ReturnType<typeof useForm>['Field']>[0]['children']>[0]
  isInvalid: boolean
}

function FormResolver({
  type,
  label,
  description,
  field,
  isInvalid,
  //
  hide,
  config,
  options,
  ...props
}: FormResolverProps & {
  hide?: boolean
  config?: { invalidFieldset?: boolean }
  options?: FieldFormFieldOption[]
}) {
  const value = (field.state.value ?? '') as string
  const fieldProps = {
    'data-invalid': config?.invalidFieldset ? isInvalid : void 0,
  }

  if (hide) {
    return null
  }

  switch (type) {
    case 'calendar-date': {
      return null /** @TODO */
    }
    case 'combobox': {
      return (
        <Field {...fieldProps}>
          <FieldLabel htmlFor={field.name}>{label}</FieldLabel>
          <Combobox
            {...props}
            selected={value}
            onSelect={(val) => field.handleChange(val)}
            command={{ defaultValue: value || '-' }}
            popoverTrigger={{ id: field.name, 'aria-invalid': isInvalid }}
            items={options ?? []}
          />
          {isInvalid ? (
            <FieldError errors={field.state.meta.errors} />
          ) : (
            <FieldDescription>{description}</FieldDescription>
          )}
        </Field>
      )
    }
    case 'select': {
      return (
        <Field {...fieldProps}>
          <FieldLabel htmlFor={field.name}>{label}</FieldLabel>
          <Select name={field.name} value={value} onValueChange={(val) => field.handleChange(val)}>
            <SelectTrigger id={field.name} aria-invalid={isInvalid}>
              <SelectValue {...props} />
            </SelectTrigger>
            <SelectContent>
              {options?.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {isInvalid ? (
            <FieldError errors={field.state.meta.errors} />
          ) : (
            <FieldDescription>{description}</FieldDescription>
          )}
        </Field>
      )
    }
    case 'checkbox': {
      return (
        <Field {...fieldProps}>
          <FieldTitle>{label}</FieldTitle>
          <FieldGroup className='gap-1.5'>
            {options?.map((option, index) => (
              <Field key={option.value} orientation='horizontal'>
                <Checkbox
                  id={`${field.name}[${index}]`}
                  name={field.name}
                  aria-invalid={isInvalid}
                  checked={value.includes(option.value)}
                  onCheckedChange={(checked) => {
                    if (checked) {
                      field.pushValue(option.value as never)
                    } else {
                      const index = value.indexOf(option.value)
                      if (index > -1) {
                        field.removeValue(index)
                      }
                    }
                  }}
                />
                <FieldLabel htmlFor={`${field.name}[${index}]`} className='font-normal'>
                  {option.label}
                </FieldLabel>
              </Field>
            ))}
          </FieldGroup>
          {isInvalid ? (
            <FieldError errors={field.state.meta.errors} />
          ) : (
            <FieldDescription>{description}</FieldDescription>
          )}
        </Field>
      )
    }
    case 'radio': {
      return (
        <Field {...fieldProps}>
          <FieldTitle>{label}</FieldTitle>
          <RadioGroup
            name={field.name}
            value={value}
            onValueChange={(val) => field.handleChange(val)}
          >
            {options?.map((option, index) => (
              <Fragment key={option.value}>
                <Field {...fieldProps} orientation='horizontal'>
                  <RadioGroupItem
                    value={option.value}
                    aria-invalid={isInvalid}
                    id={`${field.name}[${index}]`}
                  />
                  <FieldLabel htmlFor={`${field.name}[${index}]`} className='font-normal'>
                    {option.label}
                  </FieldLabel>
                </Field>
              </Fragment>
            ))}
          </RadioGroup>
          {isInvalid ? (
            <FieldError errors={field.state.meta.errors} />
          ) : (
            <FieldDescription>{description}</FieldDescription>
          )}
        </Field>
      )
    }
  }

  return (
    <Field {...fieldProps}>
      <FieldLabel htmlFor={field.name}>{label}</FieldLabel>
      <Input
        autoComplete='off'
        {...props}
        type={type}
        value={value}
        onChange={(e) => field.handleChange(e.target.value)}
        id={field.name}
        name={field.name}
        aria-invalid={isInvalid}
      />
      {isInvalid ? (
        <FieldError errors={field.state.meta.errors} />
      ) : (
        <FieldDescription>{description}</FieldDescription>
      )}
    </Field>
  )
}

function FormField<T>({ groups, option, submit, config, ...props }: FieldFormProps<T>) {
  const form = useForm(option as never)
  return (
    <form
      {...props}
      onSubmit={(e) => {
        props.onSubmit?.(e)

        if (!e.defaultPrevented) {
          e.preventDefault()

          void form.handleSubmit()
        }
      }}
    >
      <FieldGroup>
        {groups.map(({ title, fields = [] }, index) => (
          <FieldGroup key={index}>
            <FieldSet>
              <FieldLegend className='w-full border-b pb-3 font-semibold data-[variant=legend]:text-xl'>
                {title}
              </FieldLegend>
              <Field
                orientation='responsive'
                className={cn(
                  'flex-wrap justify-between gap-6 @md/field-group:items-start',
                  '*:min-w-[calc(50%-12px)] *:@md/field-group:max-w-[calc(50%-12px)]'
                )}
              >
                {fields
                  .filter(({ show = true }) => !!show)
                  .map(({ show: _, ...rest }) => ({ ...rest }))
                  .map(({ type, name, listeners, options = [], ...fieldProps }) => (
                    <form.Field key={name} listeners={listeners as never} name={name}>
                      {(field) => (
                        <FormResolver
                          {...fieldProps}
                          {...{ type, field, config, options }}
                          isInvalid={field.state.meta.isTouched && !field.state.meta.isValid}
                        />
                      )}
                    </form.Field>
                  ))}
              </Field>
            </FieldSet>
          </FieldGroup>
        ))}
        <Field orientation='horizontal'>
          <Button
            {...submit}
            style={{ '--primary': 'black', '--primary-foreground': 'white' } as React.CSSProperties}
            type='submit'
          />
        </Field>
      </FieldGroup>
    </form>
  )
}

export { FormField }
